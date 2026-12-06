"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import Stage3D, { Emitter, steel } from "./Stage3D";

const clamp = THREE.MathUtils.clamp;
const PIPE_X = 1.0;
const CYCLE = 10;

function Scene() {
  const plumber = useRef<THREE.Group>(null!);
  const arm = useRef<THREE.Group>(null!);
  const legA = useRef<THREE.Mesh>(null!);
  const legB = useRef<THREE.Mesh>(null!);
  const wheel = useRef<THREE.Mesh>(null!);
  const water = useRef<THREE.MeshStandardMaterial>(null!);
  const leak = useRef(1);
  const flow = useRef(0);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const p = t % CYCLE;
    const walkIn = clamp(p / 2.5, 0, 1);
    const turn = clamp((p - 2.5) / 2.5, 0, 1);
    const walkOut = clamp((p - 8.5) / 1.5, 0, 1);
    const walking = p < 2.5 || p > 8.5;
    plumber.current.position.x = THREE.MathUtils.lerp(-3.4, -0.3, walkIn) - walkOut * 3.2;
    plumber.current.position.y = walking ? Math.abs(Math.sin(t * 8)) * 0.06 : 0;
    legA.current.rotation.z = walking ? Math.sin(t * 8) * 0.5 : 0;
    legB.current.rotation.z = walking ? -Math.sin(t * 8) * 0.5 : 0;
    const reaching = p >= 2.5 && p <= 8.5 ? 1 : 0;
    const wiggle = turn > 0 && turn < 1 ? Math.sin(t * 6) * 0.12 : 0;
    arm.current.rotation.z = THREE.MathUtils.lerp(arm.current.rotation.z, reaching ? 1.35 + wiggle : 0.15, 0.1);
    wheel.current.rotation.z = turn * Math.PI * 3;
    leak.current = p < 8.5 ? 1 - turn : 0;
    flow.current = p < 2.5 ? 0 : Math.min(turn, 1);
    if (p >= 5) flow.current = 1;
    water.current.opacity = 0.15 + flow.current * 0.5;
    water.current.emissiveIntensity = 0.2 + flow.current * 0.8;
  });
  return <group position={[-0.2, 0, 0]}>
    <mesh rotation-x={-Math.PI / 2} position-y={-1.7}><circleGeometry args={[3.2, 48]} /><meshBasicMaterial color="#04121f" transparent opacity={0.55} /></mesh>
    <mesh position={[PIPE_X, 0.1, 0]}><cylinderGeometry args={[0.32, 0.32, 3.4, 40]} /><meshStandardMaterial {...steel} /></mesh>
    <mesh position={[PIPE_X, 0.1, 0]}><cylinderGeometry args={[0.2, 0.2, 3.42, 24]} /><meshStandardMaterial ref={water} color="#38bdf8" emissive="#0ea5e9" transparent opacity={0.15} /></mesh>
    {[1.8, -1.6].map((y) => <mesh key={y} position={[PIPE_X, y, 0]}><cylinderGeometry args={[0.44, 0.44, 0.16, 40]} /><meshStandardMaterial color="#2b86c5" metalness={0.6} roughness={0.35} /></mesh>)}
    <mesh ref={wheel} position={[PIPE_X, -0.5, 0.36]}><torusGeometry args={[0.22, 0.04, 12, 32]} /><meshStandardMaterial color="#ef4444" metalness={0.4} roughness={0.4} /></mesh>
    <mesh position={[PIPE_X, 0.7, 0.3]}><boxGeometry args={[0.06, 0.22, 0.06]} /><meshStandardMaterial color="#10253a" /></mesh>
    <Emitter count={30} strength={leak} speed={0.9} place={(k, i, d) => { d.position.set(PIPE_X + 0.34 + k * 1.1, 0.7 + k * 0.45 - k * k * 1.9, 0.3 + Math.sin(i * 9.1) * 0.08); d.scale.setScalar(0.05 + (i % 3) * 0.01); }} />
    <Emitter count={14} strength={flow} speed={0.5} place={(k, i, d) => { d.position.set(PIPE_X + Math.sin(i * 5.7) * 0.08, 1.7 - k * 3.3, 0); d.scale.setScalar(0.07); }} />
    <group ref={plumber} position={[-3.4, 0, 0.35]}>
      <mesh ref={legA} position={[-0.12, -1.2, 0]}><capsuleGeometry args={[0.12, 0.5, 6, 12]} /><meshStandardMaterial color="#1e3a5f" /></mesh>
      <mesh ref={legB} position={[0.12, -1.2, 0]}><capsuleGeometry args={[0.12, 0.5, 6, 12]} /><meshStandardMaterial color="#1e3a5f" /></mesh>
      <mesh position={[0, -0.4, 0]}><capsuleGeometry args={[0.3, 0.6, 8, 16]} /><meshStandardMaterial color="#2563eb" roughness={0.6} /></mesh>
      <mesh position={[0, 0.38, 0]}><sphereGeometry args={[0.26, 24, 24]} /><meshStandardMaterial color="#f5cfa8" roughness={0.7} /></mesh>
      <mesh position={[0, 0.46, 0]}><sphereGeometry args={[0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#facc15" roughness={0.4} /></mesh>
      <mesh position={[0.1, 0.46, 0.05]}><cylinderGeometry args={[0.36, 0.36, 0.04, 24]} /><meshStandardMaterial color="#facc15" roughness={0.4} /></mesh>
      <group ref={arm} position={[0.3, -0.15, 0]} rotation-z={0.15}>
        <mesh position={[0, -0.3, 0]}><capsuleGeometry args={[0.09, 0.45, 6, 12]} /><meshStandardMaterial color="#2563eb" /></mesh>
        <mesh position={[0, -0.72, 0]}><boxGeometry args={[0.08, 0.34, 0.06]} /><meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} /></mesh>
      </group>
    </group>
  </group>;
}
export default function RepairScene3D() { return <Stage3D z={7.5}><Scene /></Stage3D>; }
