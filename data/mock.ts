export type FishConfig = {
  id: string;
  speed: number;
  amplitude: number;
  phase: number;
};

export type PebbleConfig = {
  id: string;
  x: number;
  z: number;
  scale: number;
};

export type BubbleConfig = {
  id: string;
  x: number;
  z: number;
  speed: number;
  size: number;
  startY: number;
};

export type PlantStemConfig = {
  id: string;
  x: number;
  height: number;
};

export const orangeFishSchool: FishConfig[] = [
  { id: "orange-1", speed: 0.5, amplitude: 0.3, phase: 0.2 },
  { id: "orange-2", speed: 0.45, amplitude: 0.25, phase: 1.1 },
  { id: "orange-3", speed: 0.6, amplitude: 0.2, phase: 2.4 },
  { id: "orange-4", speed: 0.4, amplitude: 0.35, phase: 3.0 },
  { id: "orange-5", speed: 0.55, amplitude: 0.28, phase: 4.1 },
];

export const pebbleField: PebbleConfig[] = [
  { id: "p1", x: -4.6, z: -0.8, scale: 0.38 },
  { id: "p2", x: -3.9, z: -0.4, scale: 0.34 },
  { id: "p3", x: -3.1, z: -0.7, scale: 0.3 },
  { id: "p4", x: -2.4, z: -0.5, scale: 0.45 },
  { id: "p5", x: -1.7, z: -0.8, scale: 0.28 },
  { id: "p6", x: -0.9, z: -0.6, scale: 0.32 },
  { id: "p7", x: -0.2, z: -0.75, scale: 0.42 },
  { id: "p8", x: 0.6, z: -0.45, scale: 0.36 },
  { id: "p9", x: 1.4, z: -0.72, scale: 0.33 },
  { id: "p10", x: 2.1, z: -0.55, scale: 0.41 },
  { id: "p11", x: 2.9, z: -0.8, scale: 0.29 },
  { id: "p12", x: 3.6, z: -0.5, scale: 0.35 },
  { id: "p13", x: 4.3, z: -0.78, scale: 0.39 },
];

export const bubbleStream: BubbleConfig[] = [
  { id: "b1", x: -4.2, z: 0.4, speed: 0.35, size: 0.035, startY: 0.5 },
  { id: "b2", x: -3.6, z: 0.55, speed: 0.45, size: 0.025, startY: -0.2 },
  { id: "b3", x: -2.2, z: 0.45, speed: 0.38, size: 0.03, startY: -0.7 },
  { id: "b4", x: -1.4, z: 0.4, speed: 0.5, size: 0.026, startY: 0.1 },
  { id: "b5", x: 0.2, z: 0.5, speed: 0.42, size: 0.022, startY: -0.5 },
  { id: "b6", x: 1.7, z: 0.45, speed: 0.4, size: 0.03, startY: -0.1 },
  { id: "b7", x: 2.8, z: 0.55, speed: 0.33, size: 0.036, startY: -0.8 },
  { id: "b8", x: 3.7, z: 0.5, speed: 0.48, size: 0.024, startY: -0.3 },
];

export const plantStems: PlantStemConfig[] = [
  { id: "s1", x: -0.35, height: 1.8 },
  { id: "s2", x: -0.1, height: 2.0 },
  { id: "s3", x: 0.15, height: 1.7 },
  { id: "s4", x: 0.4, height: 2.2 },
  { id: "s5", x: 0.65, height: 1.9 },
];
