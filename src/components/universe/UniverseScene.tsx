"use client";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type ComponentRef,
} from "react";
import { getImageProps } from "next/image";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  AdditiveBlending,
  Color,
  Group,
  MathUtils,
  ShaderMaterial,
  TextureLoader,
  Vector3,
} from "three";
import type { VentureId } from "@/data/ventures";
import { fragment, materials, vertex } from "./materials";
import {
  JourneyCamera,
  fieldOfView,
  orbitPoint,
  paths,
  type Path,
} from "./journey";

function Orbit({ path, flight }: { path: Path; flight: JourneyCamera }) {
  const line = useRef<ComponentRef<typeof Line>>(null);
  useFrame(() => {
    if (line.current) {
      const lights = flight.lights;
      const approach = lights.x + lights.y + lights.z;
      line.current.material.opacity =
        (path.id === "platform" ? 0.42 : 0.53) * (1 - 0.64 * approach);
    }
  });
  const points = useMemo(
    () =>
      Array.from({ length: 241 }, (_, i) =>
        orbitPoint(path, (i * Math.PI) / 120),
      ),
    [path],
  );
  const colors = useMemo(
    () =>
      points.map(({ x, z }, i): [number, number, number, number] => {
        // Let the orbit recede behind the copy and brighten on the near side.
        const fade =
          path.id === "digital" ? MathUtils.smoothstep(x, -2.1, -1.05) : 1;
        const distance = 1 - Math.cos((i * Math.PI) / 120 - path.phase);
        const clearance = MathUtils.smoothstep(distance, 0.036, 0.09);
        return [0.62, 0.7, 0.84, fade * clearance * (0.76 + 0.105 * z)];
      }),
    [points, path],
  );
  return (
    <Line
      ref={line}
      points={points}
      vertexColors={colors}
      transparent
      depthWrite={false}
      opacity={path.id === "platform" ? 0.42 : 0.53}
      lineWidth={1}
    />
  );
}

function Halo({
  color,
  radius,
  flight,
  index,
}: {
  color: string;
  radius: number;
  flight: JourneyCamera;
  index: number;
}) {
  const plane = useRef<ShaderMaterial>(null);
  useFrame(() => {
    if (plane.current)
      plane.current.uniforms.gain.value = intensity(flight.lights, index);
  });
  const uniforms = useMemo(
    () => ({
      gain: { value: 1 },
      tint: { value: new Color(color).convertLinearToSRGB() },
    }),
    [color],
  );
  return (
    <mesh position-z={-0.01} raycast={() => null}>
      <planeGeometry args={[radius * 3.6, radius * 3.6]} />
      <shaderMaterial
        ref={plane}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`varying vec2 xy;
        void main(){xy=(uv-.5)*3.6; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
        fragmentShader={`varying vec2 xy; uniform vec3 tint; uniform float gain;
        void main(){
          float d = max(length(xy)-1.,0.);
          float intensity = .27+.73*max(0.,dot(xy,vec2(-.62,.78)));
          float glow = .22*exp(-d*24.)+.14*exp(-d*5.);
          gl_FragColor=vec4(tint,glow*intensity*gain);
        }`}
      />
    </mesh>
  );
}

function intensity(lights: Vector3, index: number) {
  const level = index < 0 ? 0 : lights.getComponent(index);
  return 1 - 0.87 * (lights.x + lights.y + lights.z - level) + 0.55 * level;
}

function Planet({
  flight,
  path,
  onSelect,
  ecosystem,
}: {
  flight: JourneyCamera;
  path?: Path;
  onSelect?: (id: VentureId) => void;
  ecosystem: boolean;
}) {
  const group = useRef<Group>(null);
  const name = path?.id ?? "core";
  const surface = materials[name];
  // Next supplies a 2x map for the desktop stage. R3F caches it across
  // both scenes, and the mobile fallback never imports this component.
  const { props } = getImageProps({
    src: `/images/planets/${surface.image}.webp`,
    alt: "",
    width: 375,
    height: 375,
  });
  const portrait = useLoader(TextureLoader, props.src);
  const radius = path?.radius ?? 1.89;
  const index = path ? paths.indexOf(path) : -1;
  const material = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      portrait: { value: portrait },
      disc: { value: new Vector3(...surface.disc).divideScalar(1200) },
      time: { value: 0 },
      gain: { value: 1 },
      focus: { value: 0 },
      accent: {
        value: new Color(path?.color ?? "#ffffff").convertLinearToSRGB(),
      },
    }),
    [path, portrait, surface],
  );
  const position = useMemo(
    () => (path ? orbitPoint(path, path.phase) : new Vector3()),
    [path],
  );
  useFrame((_, delta) => {
    if (!group.current || !material.current) return;
    const shader = material.current.uniforms;
    shader.gain.value = Math.min(1, intensity(flight.lights, index));
    shader.focus.value = path ? flight.lights.getComponent(index) : 0;
    const clock = shader.time;
    clock.value += Math.min(delta, 0.05);
    const t = clock.value;
    if (path && !ecosystem) {
      const angle = path.phase + 0.095 * Math.sin(t * 0.15);
      orbitPoint(path, angle, group.current.position);
    }
    group.current.rotation.y = 0.065 * Math.sin(0.14 * t);
  });
  return (
    <group ref={group} position={position}>
      <Halo
        index={index}
        flight={flight}
        color={path?.color ?? "#c9dcff"}
        radius={radius}
      />
      <mesh
        onPointerOver={(e) => {
          if (!path || !onSelect) return;
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (path) onSelect?.(path.id);
        }}
      >
        {/* Small orbiting worlds never fill the hero. Keep the high-resolution
            silhouette for the core and all close-up camera flights. */}
        <sphereGeometry
          args={path && !ecosystem ? [radius, 64, 48] : [radius, 112, 80]}
        />
        <shaderMaterial
          ref={material}
          vertexShader={vertex}
          fragmentShader={fragment(name)}
          uniforms={uniforms}
        />
      </mesh>
    </group>
  );
}

function Worlds({
  selected,
  onSelect,
  ecosystem,
  onReady,
}: {
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
  ecosystem: boolean;
  onReady: () => void;
}) {
  const system = useRef<Group>(null);
  const ready = useRef(false);
  const pending = useRef(0);
  useEffect(
    () => () => {
      cancelAnimationFrame(pending.current);
      ready.current = false;
    },
    [],
  );
  const flight = useMemo(() => new JourneyCamera(), []);

  useFrame(({ pointer, camera, size }, delta) => {
    // The hero and its poster share an 8.5 × 6.6 view box.
    const zoom = Math.min(size.width / 8.5, size.height / 6.6);
    if (!ecosystem && camera.zoom !== zoom) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
    const t = 1 - Math.exp(-Math.min(delta, 0.05) * 3);
    if (ecosystem) {
      flight.update(selected, size.width / size.height, Math.min(delta, 0.12));
      camera.position.copy(flight.position);
      camera.quaternion.copy(flight.rotation);
    } else if (system.current) {
      system.current.rotation.y +=
        (pointer.x * 0.055 - system.current.rotation.y) * t;
      system.current.rotation.x +=
        (-pointer.y * 0.05 - system.current.rotation.x) * t;
    }
    if (!ready.current) {
      ready.current = true;
      pending.current = requestAnimationFrame(onReady);
    }
  }, -1);
  return (
    <group ref={system} position-x={ecosystem ? 0 : 0.2}>
      <Planet flight={flight} ecosystem={ecosystem} />
      {paths.map((path) => (
        <Orbit flight={flight} path={path} key={path.id} />
      ))}
      {paths.map((path) => (
        <Planet
          flight={flight}
          path={path}
          key={path.id}
          onSelect={onSelect}
          ecosystem={ecosystem}
        />
      ))}
    </group>
  );
}
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function UniverseScene({
  selected,
  onSelect,
  ecosystem = false,
  onReady,
  onFailure,
}: {
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
  ecosystem?: boolean;
  onReady: () => void;
  onFailure: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0 },
    );
    if (root.current) observer.observe(root.current);
    const visibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      document.body.style.cursor = "";
    };
  }, []);
  return (
    <div className="webgl-layer" ref={root} aria-hidden="true">
      <SceneBoundary onFailure={onFailure}>
        <Canvas
          orthographic={!ecosystem}
          camera={{ position: [0, 0, 9], fov: fieldOfView }}
          dpr={[1, 1.5]}
          frameloop={visible && pageVisible ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          onCreated={({ gl }) => {
            gl.setClearColor("#090909", 0);
            gl.domElement.addEventListener("webglcontextlost", onFailure, {
              once: true,
            });
          }}
          fallback={null}
        >
          <Suspense fallback={null}>
            <Worlds
              selected={selected}
              onSelect={onSelect}
              ecosystem={ecosystem}
              onReady={onReady}
            />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
