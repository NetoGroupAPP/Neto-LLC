// The same surface functions shade the overview and the close-up camera.
// Surface coordinates stay on the sphere while the studio lighting stays fixed.
export const vertex = /* glsl */ `
  varying vec3 surface;
  varying vec3 viewNormal;
  varying vec3 eye;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    surface = normal;
    viewNormal = normalMatrix * normal;
    eye = isOrthographic ? vec3(0., 0., 1.) : -p.xyz;
    gl_Position = projectionMatrix * p;
  }
`;

const studio = /* glsl */ `
  varying vec3 surface;
  varying vec3 viewNormal;
  varying vec3 eye;
  uniform float time;
  uniform float gain;
  uniform float focus;
  uniform vec3 accent;
  const float tau = 6.2831853;
  float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float stroke(float d, float width, float aa) {
    return 1. - smoothstep(max(0., width-aa), width+aa, abs(d));
  }
  float highlight(vec3 n, vec3 light, float power) {
    return pow(max(0., dot(n, normalize(light))), power);
  }
  // A broad overhead softbox and a much narrower reflected strip.
  float metal(vec3 n) {
    float key = highlight(n, vec3(-.55,.82,.32), 4.);
    float strip = highlight(n, vec3(-.48,.86,.22), 36.);
    float fill = highlight(n, vec3(.9,-.45,.15), 12.);
    return .04 + .31*key + .48*strip + .19*fill;
  }
  float rim(vec3 n, float z) {
    return pow(1.-z, 3.) * (.18 + highlight(n, vec3(-.67,.74,.0), 2.)
      + .72*highlight(n, vec3(.94,-.4,.0), 5.));
  }
  // Stereographic chart, with the seam on the hidden hemisphere.
  vec2 chart(vec3 p) {
    return p.xy * (2. / (1. + p.z));
  }
`;

const core = /* glsl */ `
  vec3 shade(vec3 p, vec3 n, float z) {
    vec3 axis = normalize(vec3(-.43, .72, .56));
    vec3 tangent = normalize(cross(axis, vec3(0., 0., 1.)));
    float angle = atan(dot(p, cross(axis,tangent)), dot(p,tangent)) / tau;
    float lat = acos(clamp(dot(p,axis),-1.,1.));
    float band = lat * 8.;
    float row = floor(band + .5);
    float d = band - row;
    float aa = max(.012, .55*fwidth(band));
    float seed = hash(vec2(row, 7.));
    float bearing = angle + seed + .015*sin(.26*time + row);
    float machining = hash(vec2(floor(lat*1100.),floor(angle*80.)));
    float brush = (machining-.5)*.14 + .055*sin(470.*lat);
    float base = metal(n) * (.91 + brush + .16*seed);
    base += .058*highlight(n, vec3(-.9,.16,.5), 9.);
    // Recessed channels, polished lips and an inset polar lens.
    float groove = stroke(d, .105, aa);
    float bevel = stroke(d-.112, .024, aa);
    float edge = stroke(d+.11, .018, aa);
    base *= 1. - .88*groove;
    base += (bevel+.35*edge)*(.068 + .58*metal(n));
    base *= 1.-.35*stroke(d+.22,.024,aa);
    float lens = 1.-smoothstep(.21,.24,lat);
    base = mix(base, .022 + .15*highlight(n,axis,120.), lens);
    // Three repeating courses of light, interrupted at the panel joins.
    float pulse = .5+.5*cos(tau*bearing);
    float join = smoothstep(.008,.022,abs(fract(bearing*4.)-.5));
    float lit = mix(.09, .88, step(1.5,mod(row,3.)));
    lit += .7*pow(pulse,12.);
    lit *= join;
    float trace = stroke(d,.023,aa)*min(1.,.055/aa);
    float glow = exp(-abs(d)*10.)*.23 + exp(-abs(d)*32.)*.38;
    float ticks = step(.7,fract(180.*bearing))*stroke(d-.205,.055,aa)
                  *step(1.5,mod(row,4.))*(1.-smoothstep(.03,.09,aa));
    float light = lit*(trace+glow) + ticks*.32;
    light += stroke(lat-.217,.005,aa/8.) + .54*exp(-abs(lat-.217)*75.);
    light += .96*exp(-lat*lat*1100.);
    return vec3(.85,.91,1.)*(base + rim(n,z)) + vec3(.94,.975,1.)*light;
  }
`;

const technology = /* glsl */ `
  vec3 shade(vec3 p, vec3 n, float z) {
    vec2 uv = chart(p)*mat2(.84,-.54,.54,.84)*2.6;
    vec2 tile = floor(uv);
    vec2 q = fract(uv)-.5;
    float seed = hash(tile);
    if(seed > .5) q = q.yx;
    if(fract(seed*4.) > .5) q.x = -q.x;
    // Bundles of parallel traces with 45 degree bends and circular vias.
    float shift = clamp(q.y+.11,-.17,.17);
    float bus = (q.x-shift)*8.;
    float lane = floor(bus+.5);
    float id = hash(tile+lane*13.);
    float stop = .25 + .16*id;
    float mask = step(abs(lane), 2.) * step(q.y, stop);
    float aa = max(.015,.5*fwidth(bus));
    float line = stroke(bus-lane,.084,aa)*mask;
    float via = length(vec2(bus-lane,8.*(q.y-stop)));
    float pad = stroke(via-.21,.075,aa)*step(abs(lane),2.);
    float panel = max(abs(q.x),abs(q.y));
    float base = metal(n)*(.52+seed*.52)*(1.-.88*smoothstep(.474,.5,panel));
    base += .1*stroke(panel-.45,.005,aa*.1);
    float signal = .42+.58*pow(.5+.5*cos(4.*q.y+time*.8+id*15.),3.);
    float activeLane = step(.5,id);
    float glow = mask*exp(-abs(bus-lane)*4.) + exp(-via*2.)*step(abs(lane),2.);
    float energy = (line + pad + glow*.64)*(.075 + activeLane*signal) * (.27 + .74*z);
    return vec3(.62,.74,.91)*base + vec3(.18,.53,1.)*rim(n,z)
        + vec3(.038,.54,1.45)*energy + vec3(.58,.92,1.)*pad*activeLane*z;
  }
`;

const digital = /* glsl */ `
  vec3 shade(vec3 p, vec3 n, float z) {
    float t = time*.16;
    vec3 q = p + .29*sin(3.6*p.yzx + t) + .22*cos(4.2*p.zxy - t*.7);
    q += .13*sin(6.*q.zxy+t*.8);
    float flow = q.y + .52*q.x + .32*sin(4.*q.z+q.x);
    float phase = flow*12.;
    float curl = sin(phase);
    float foil = pow(.5+.5*curl, 4.);
    float hot = pow(.5+.5*sin(phase+.68), 49.);
    float ripple = pow(.5+.5*sin(phase*3.+.5), 8.);
    vec3 pigment = mix(vec3(.39,.14,.96),vec3(.95,.18,.64),smoothstep(.16,.98,q.x));
    float key = highlight(n,vec3(-.6,.8,.55),2.);
    vec3 base = vec3(.04,.022,.068) + pigment*(.085 + .78*foil + .115*ripple);
    base += vec3(.88,.76,1.)*(.82*hot + .59*key*foil + .28*ripple*foil);
    // Two narrow waves travel over the same liquid surface.
    float ribbon = flow + .14*sin(3.*p.x + time*.35) + .28*sin(time*.2);
    base += focus * vec3(.57,.32,.86) * (exp(-abs(ribbon)*70.) + .46*exp(-abs(ribbon-.045)*110.));
    return base*(.15 + .58*z + .69*key) + vec3(.72,.46,1.)*rim(n,z) + metal(n)*.36;
  }
`;

const platform = /* glsl */ `
  vec2 nodeAt(vec2 cell) {
    return cell + .18 + .64*vec2(hash(cell),hash(cell+9.1));
  }
  float link(vec2 q,vec2 a,vec2 b) {
    vec2 ab = b-a;
    return length(q-a-ab*clamp(dot(q-a,ab)/dot(ab,ab),0.,1.));
  }
  vec2 network(vec2 uv) {
    vec2 cell = floor(uv);
    vec2 a = nodeAt(cell);
    // Include the links crossing a cell corner even if neither node
    // belongs to this cell, so the network stays continuous in close-ups.
    float d = 2.;
    float point = length(uv-a);
    vec2 stepX = vec2(1.,0.);
    for(int i=0; i<4; i++) {
      vec2 stepY = vec2(-stepX.y,stepX.x);
      vec2 b = nodeAt(cell+stepX);
      vec2 c = nodeAt(cell+stepY);
      vec2 diagonal = nodeAt(cell+stepX+stepY);
      d = min(d,link(uv,a,b));
      if(length(diagonal-a)<1.48) d = min(d,link(uv,a,diagonal));
      if(length(b-c)<1.48) d = min(d,link(uv,b,c));
      stepX = stepY;
    }
    float aa = .42*length(fwidth(uv));
    float pulse = .7 + .3*cos(time*1.1 + 32.*hash(cell));
    return vec2(.39*stroke(d,.012,aa)+.095*exp(-d*14.),
                pulse*(stroke(point,.054,aa)+.86*exp(-point*11.)));
  }
  vec3 shade(vec3 p, vec3 n, float z) {
    vec2 uv = chart(p)*3.15;
    vec2 front = network(uv);
    vec2 inside = network(uv*.8 + 11. + .55*p.z);
    vec3 mint = vec3(.15,1.,.71);
    float edge = pow(1.-z, 1.6);
    vec3 glass = vec3(.006,.057,.047) + mint*(.15*edge+.34*metal(n));
    float key = highlight(n,vec3(-.48,.65,.63),2.);
    float wave = pow(.5+.5*cos(length(uv + vec2(1.6,-1.2))*4. - time*1.7), 9.);
    glass += focus*mint*wave*(front.x*1.7 + front.y*.55);
    glass += mint*(front.x*(.22+.57*z+.42*key) + .15*(inside.x+inside.y));
    glass += vec3(.73,1.,.92)*front.y*(.31+.63*z);
    glass += .72*highlight(n,vec3(-.53,.75,.39),48.);
    glass += .28*highlight(n,vec3(.63,-.68,.27),22.);
    return glass + vec3(.4,1.,.83)*rim(n,z);
  }
`;

export const materials = { core, technology, digital, platform };

export function fragment(name: keyof typeof materials) {
  return (
    studio +
    materials[name] +
    /* glsl */ `
    void main() {
      vec3 n = normalize(viewNormal);
      float z = clamp(dot(n,normalize(eye)),0.,1.);
      // Studio palette is specified in display space.
      vec3 reflected = accent*focus*pow(1.-z,1.7)*(.26+.44*max(n.y,0.));
      gl_FragColor = vec4(gain*shade(normalize(surface),n,z)+reflected,1.);
    }
  `
  );
}
