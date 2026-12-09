"use client";
import { useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const steel = { color: "#a9bccd", metalness: 0.7, roughness: 0.3 };

export default function Stage3D({ children, z = 7, fov = 40 }: { children: ReactNode; z?: number; fov?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="stage3d" aria-hidden="true">
      <Canvas frameloop={visible ? "always" : "never"} dpr={typeof window !== "undefined" && window.innerWidth < 768 ? [1, 1.2] : [1, 1.75]} camera={{ position: [0, 0, z], fov }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 5, 5]} intensity={2.4} />
        <directionalLight position={[-5, 2, 2]} intensity={0.8} color="#ffd9a8" />
        <pointLight position={[-4, -1, 3]} intensity={30} color="#38bdf8" />
        {children}
      </Canvas>
    </div>
  );
}

export function Emitter({ count, place, strength, speed = 0.6 }: {
  count: number; speed?: number; strength?: MutableRefObject<number>;
  place: (k: number, i: number, d: THREE.Object3D) => void;
}) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  return (
    <EmitterFrame refMesh={ref} count={count} place={place} strength={strength} speed={speed} dummy={dummy} />
  );
}
function EmitterFrame({ refMesh, count, place, strength, speed, dummy }: any) {
  useFrame(({ clock }: { clock: THREE.Clock }) => {
    for (let i = 0; i < count; i++) {
      const k = (clock.elapsedTime * speed + i / count) % 1;
      place(k, i, dummy);
      const factor = strength ? strength.current : 1;
      dummy.scale.multiplyScalar(factor);
      dummy.updateMatrix();
      refMesh.current.setMatrixAt(i, dummy.matrix);
    }
    refMesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={refMesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial color="#7dd3fc" emissive="#0ea5e9" emissiveIntensity={0.6} transparent opacity={0.85} />
    </instancedMesh>
  );
}
