import { Euler, MathUtils, Quaternion, Vector3 } from "three";
import type { VentureId } from "@/data/ventures";

export const paths = [
  {
    id: "technology",
    radius: 0.78,
    color: "#358cff",
    width: 3.16,
    slope: 1.51,
    height: 1.21,
    phase: 3.22,
  },
  {
    id: "digital",
    radius: 0.66,
    color: "#ac68ff",
    width: 2.9,
    slope: -1.08,
    height: 2.12,
    phase: -0.71,
  },
  {
    id: "platform",
    radius: 0.53,
    color: "#39edb7",
    width: 3.02,
    slope: 1.92,
    height: 1.77,
    phase: 0.83,
  },
] as const;
export type Path = (typeof paths)[number];

export function orbitPoint(path: Path, angle: number, point = new Vector3()) {
  const u = Math.cos(angle),
    v = Math.sin(angle);
  return point.set(path.width * u, path.slope * u + path.height * v, -2.6 * v);
}

export const fieldOfView = 16;
const halfAngle = MathUtils.degToRad(fieldOfView / 2);
const duration = 1.55;
const angles = [
  new Euler(0.055, 0.12, -0.035),
  new Euler(0.08, -0.14, 0.045),
  new Euler(-0.07, -0.09, -0.025),
];

class Pose {
  position = new Vector3();
  rotation = new Quaternion();
  // Each component is the intensity of one world's environment.
  lights = new Vector3();

  copy(other: Pose) {
    this.position.copy(other.position);
    this.rotation.copy(other.rotation);
    this.lights.copy(other.lights);
  }

  frame(selected: VentureId | undefined, aspect: number) {
    const index = paths.findIndex((p) => p.id === selected);
    this.lights.set(0, 0, 0);
    if (index === -1) {
      const height = Math.max(3.52, 4.24 / aspect);
      this.position.set(-0.2, -0.07, height / Math.tan(halfAngle));
      this.rotation.identity();
      return;
    }
    const path = paths[index];
    this.lights.setComponent(index, 1);
    this.rotation.setFromEuler(angles[index]);
    // Fit the sphere's tangent cone to 72% of the smaller viewport dimension.
    const size = 0.72 * Math.min(1, aspect);
    const distance =
      path.radius / Math.sin(Math.atan(size * Math.tan(halfAngle)));
    this.position
      .set(0, 0, distance)
      .applyQuaternion(this.rotation)
      .add(orbitPoint(path, path.phase));
  }
}

// Independent of the render loop so the same flight can be sampled in tests.
export class JourneyCamera extends Pose {
  private start = new Pose();
  private end = new Pose();
  private selection?: VentureId;
  private aspect = 0;
  private elapsed = duration;
  private lift = 0;

  update(selected: VentureId | undefined, aspect: number, delta: number) {
    if (!this.aspect) {
      this.frame(undefined, aspect);
      this.aspect = aspect;
    }
    if (this.selection !== selected || this.aspect !== aspect) {
      // Snapshot the interpolated pose, including its light mix, on interruption.
      this.start.copy(this);
      this.end.frame(selected, aspect);
      this.elapsed = 0;
      this.lift =
        this.selection && selected && this.selection !== selected
          ? Math.max(0, 20 - (this.position.z + this.end.position.z) / 2)
          : 0;
      this.selection = selected;
      this.aspect = aspect;
    }
    if (this.elapsed === duration) return;
    this.elapsed = Math.min(duration, this.elapsed + delta);
    const t = MathUtils.smootherstep(this.elapsed, 0, duration);
    this.position.lerpVectors(this.start.position, this.end.position, t);
    // Pull back during lateral flights. The near plane always stays in
    // front of the nearest world, even on a reversed or interrupted arc.
    this.position.z += 4 * t * (1 - t) * this.lift;
    this.rotation.slerpQuaternions(this.start.rotation, this.end.rotation, t);
    this.lights.lerpVectors(this.start.lights, this.end.lights, t);
  }
}
