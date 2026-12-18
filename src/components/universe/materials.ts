// The four studio portraits are object-space optical maps. The camera and
// orbital controller only expose the front hemisphere (plus a narrow limb).
// Each registration measures the disc inside the 1200px master, origin at
// bottom left. A small inset keeps the black surround off the polished edge.
export const materials = {
  core: { image: "neto-core", disc: [598, 602, 542] },
  technology: { image: "neto-tech-world", disc: [592, 602, 546] },
  digital: { image: "neto-digital-world", disc: [594, 603, 542] },
  platform: { image: "neto-app-world", disc: [591, 603, 532] },
} as const;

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

// Modulate the photographed channels themselves so a moving highlight
// never runs across a dark gap between panels or between glass nodes.
const optics = {
  core: /* glsl */ `
    float ring = length(p.xy - vec2(-.4,.37));
    float track = pow(.5+.5*cos(16.*ring - time*.8), 6.);
    color *= vec3(.96, .99, 1.04) * (1. + track*.2);
  `,
  technology: /* glsl */ `
    float circuit = max(0.,color.b - color.r);
    float charge = pow(.5+.5*cos(dot(p,vec3(6.,4.,2.))-time*1.4), 6.);
    color += circuit * vec3(.05,.31,.62) * (.32 + charge);
  `,
  digital: /* glsl */ `
    float glass = max(0.,color.b-color.g);
    float curl = dot(p,vec3(-3.,6.,2.)) + 2.*sin(4.*p.x+time*.36);
    float ribbon = pow(.5+.5*cos(curl+time*.54), 5.);
    color += glass*vec3(.38,.13,.7)*(.22+ribbon);
  `,
  platform: /* glsl */ `
    float path = max(0.,color.g - color.r);
    float pulse = pow(.5+.5*cos(12.*distance(p,vec3(-.42,.54,.72))-time*1.6), 6.);
    color += path * vec3(.08,.19,.38)*(.68+pulse);
  `,
};

export function fragment(name: keyof typeof materials) {
  return /* glsl */ `
    varying vec3 surface;
    varying vec3 viewNormal;
    varying vec3 eye;
    uniform sampler2D portrait;
    uniform vec3 disc;
    uniform vec3 accent;
    uniform float time;
    uniform float gain;
    uniform float focus;
    void main() {
      vec3 p = normalize(surface);
      vec3 n = normalize(viewNormal);
      vec3 v = normalize(eye);
      // Keep the maps in display space, matching the halo and orbit shaders.
      vec3 color = texture2D(portrait, disc.xy + disc.z*p.xy).rgb;
      ${optics[name]}
      float grazing = 1. - clamp(dot(n,v),0.,1.);
      vec3 key = normalize(vec3(-.62,.78,.18));
      vec3 light = mix(vec3(.86,.93,1.),accent,.52+.32*focus);
      float rim = pow(grazing,3.)*(.22+.6*max(dot(n,key),0.));
      float glint = pow(max(dot(reflect(-v,n),key),0.),46.);
      // A very dim reflection closes the sliver beyond the registration.
      color *= smoothstep(-.23,.02,p.z);
      color += light*(rim+.12*glint);
      gl_FragColor = vec4(color * gain,1.);
    }
  `;
}
