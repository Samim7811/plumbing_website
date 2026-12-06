"use client";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import Stage3D, { Emitter, steel } from "./Stage3D";

const damp = THREE.MathUtils.damp;

function PipeAssembly() {
  const group = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useFrame(({ clock }, dt) => {
    const p = Math.min(window.scrollY / window.innerHeight, 1.2);
    const g = group.current;
    g.rotation.y = damp(g.rotation.y, 0.55 + pointer.current.x * 0.45 + p * 1.6, 4, dt);
    g.rotation.x = damp(g.rotation.x, -0.12 + pointer.current.y * 0.22 - p * 0.3, 4, dt);
    g.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.08;
    g.scale.setScalar(damp(g.scale.x, 0.92 + p * 0.12, 4, dt));
    ring.current.rotation.z = clock.elapsedTime * 0.15 + p * 3;
  });
  return <>
    <mesh ref={ring} rotation={[1.25, 0.2, 0]}><torusGeometry args={[2.7, 0.012, 8, 160]} /><meshBasicMaterial color="#38bdf8" transparent opacity={0.55} /></mesh>
    <group ref={group} position={[-0.5, 0.2, 0]}>
      <mesh position={[-0.8, 1.1, 0]}><cylinderGeometry args={[0.45, 0.45, 2.2, 48]} /><meshStandardMaterial {...steel} /></mesh>
      <mesh rotation={[0, 0, Math.PI]}><torusGeometry args={[0.8, 0.45, 32, 64, Math.PI / 2]} /><meshStandardMaterial {...steel} /></mesh>
      <mesh position={[1.2, -0.8, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.45, 0.45, 2.4, 48]} /><meshStandardMaterial {...steel} /></mesh>
      {[[-0.8, 2.2, 0], [-0.8, 1.2, 0]].map((p, i) => <mesh key={i} position={p as [number, number, number]}><cylinderGeometry args={[0.58, 0.58, 0.2, 48]} /><meshStandardMaterial color="#2b86c5" metalness={0.6} roughness={0.35} /></mesh>)}
      {[[2.4, -0.8, 0], [1.5, -0.8, 0]].map((p, i) => <mesh key={i} position={p as [number, number, number]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.58, 0.58, 0.2, 48]} /><meshStandardMaterial color="#2b86c5" metalness={0.6} roughness={0.35} /></mesh>)}
      <Emitter count={26} place={(k, i, d) => { d.position.set(2.6 + Math.sin(i * 12.9) * 0.12, -0.8 - k * k * 2.8, Math.cos(i * 7.3) * 0.12); d.scale.set(0.06 * (1 - k * 0.4), 0.06 * (1 + k * 2), 0.06); }} />
    </group>
  </>;
}
export default function Hero3D() { return <Stage3D z={7.2}><PipeAssembly /></Stage3D>; }
