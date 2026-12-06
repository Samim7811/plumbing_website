"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import Stage3D from "./Stage3D";

const L = 0.45, TORSO = 0.7, GROUND = -2.1;
const ease = (x: number) => x * x * (3 - 2 * x);
const seg = (t: number, a: number, b: number) => ease(THREE.MathUtils.clamp((t - a) / (b - a), 0, 1));
const handY = (th: number, lean: number) => 2 * L * Math.cos(th) + TORSO * Math.cos(lean) + 0.78;
const BLUE = "#1f46b4", NAVY = "#183a8f", SKIN = "#f2c29b", BROWN = "#4a2f1d";

function Scene() {
  const root = useRef<THREE.Group>(null!), hips = useRef<THREE.Group>(null!), torso = useRef<THREE.Group>(null!), head = useRef<THREE.Group>(null!);
  const thL = useRef<THREE.Group>(null!), thR = useRef<THREE.Group>(null!), knL = useRef<THREE.Group>(null!), knR = useRef<THREE.Group>(null!);
  const shL = useRef<THREE.Group>(null!), shR = useRef<THREE.Group>(null!), elL = useRef<THREE.Group>(null!), elR = useRef<THREE.Group>(null!);
  const thumb = useRef<THREE.Mesh>(null!), panel = useRef<THREE.Group>(null!);
  const label = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 368;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fff"; g.fillRect(0, 0, 1024, 368);
    g.fillStyle = BLUE; g.font = "600 34px monospace"; g.fillText("AQUAFLOW SERVICE", 56, 100);
    g.font = "800 88px sans-serif"; g.fillText("LET’S FIX", 56, 215); g.fillText("THAT FLOW.", 56, 320);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const enter = seg(t, 0, 1.1), walk = seg(t, 1.1, 2.2), crouch = seg(t, 2.2, 2.8), raise = seg(t, 2.7, 3.2);
    const push = seg(t, 3.0, 4.6), lower = seg(t, 5.6, 6.4);
    const th = 1.0 * crouch * (1 - push), lean = 0.4 * crouch * (1 - push);
    const stride = t > 0.6 && t < 2.3 ? Math.sin(t * 9) * 0.45 * (1 - crouch) : 0;
    const breathe = Math.sin(t * 2.2) * 0.012;

    root.current.position.set(-1.5 * (1 - walk), GROUND - 3.4 * (1 - enter), 0.3);
    root.current.rotation.y = 0.45 * (1 - lower * 0.8);
    hips.current.position.y = 2 * L * Math.cos(th) + 0.07 + breathe;
    torso.current.rotation.x = -lean;
    head.current.rotation.x = -0.5 * (1 - lower);
    thL.current.rotation.x = -th + stride; thR.current.rotation.x = -th - stride;
    knL.current.rotation.x = 2 * th + Math.max(0, -stride) * 0.8; knR.current.rotation.x = 2 * th + Math.max(0, stride) * 0.8;

    const up = 2.95 * raise * (1 - lower);
    shL.current.rotation.set(0, 0, -up); elL.current.rotation.x = -0.1 * raise;
    shR.current.rotation.set(-0.9 * lower, 0, up + 0.5 * lower); elR.current.rotation.x = -0.1 * raise * (1 - lower) - 1.7 * lower;
    thumb.current.scale.setScalar(Math.max(0.001, lower));

    // panel rests on the hands: it is only ever lifted by them, then bounces and settles
    const u = Math.max(0, t - 4.6);
    const extra = u > 0 ? 0.1 * (1 - Math.exp(-8 * u)) + 0.25 * Math.exp(-6 * u) * Math.sin(13 * u) : 0;
    panel.current.position.y = GROUND + Math.max(handY(th, lean), handY(1, 0.4)) + 0.5 + extra;
  });

  const cap = (r: number, y: number) => <mesh position={[0, y, 0]}><sphereGeometry args={[r, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={BLUE} roughness={0.5} /></mesh>;
  const arm = (side: 1 | -1, sh: typeof shL, el: typeof elL, isThumb = false) => (
    <group ref={sh} position={[0.34 * side, 0.6, 0]}>
      <mesh position={[0, -0.2, 0]}><capsuleGeometry args={[0.075, 0.25, 6, 12]} /><meshStandardMaterial color={BLUE} /></mesh>
      <group ref={el} position={[0, -0.4, 0]}>
        <mesh position={[0, -0.2, 0]}><capsuleGeometry args={[0.07, 0.25, 6, 12]} /><meshStandardMaterial color={BLUE} /></mesh>
        <mesh position={[0, -0.43, 0]}><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color={SKIN} /></mesh>
        {isThumb && <mesh ref={thumb} position={[0, -0.54, 0.02]}><capsuleGeometry args={[0.03, 0.08, 4, 8]} /><meshStandardMaterial color={SKIN} /></mesh>}
      </group>
    </group>
  );
  const leg = (x: number, th: typeof thL, kn: typeof knL) => (
    <group ref={th} position={[x, 0, 0]}>
      <mesh position={[0, -0.225, 0]}><capsuleGeometry args={[0.105, 0.25, 6, 12]} /><meshStandardMaterial color={NAVY} /></mesh>
      <group ref={kn} position={[0, -0.45, 0]}>
        <mesh position={[0, -0.225, 0]}><capsuleGeometry args={[0.095, 0.25, 6, 12]} /><meshStandardMaterial color={NAVY} /></mesh>
        <mesh position={[0, -0.46, 0.06]}><boxGeometry args={[0.2, 0.12, 0.32]} /><meshStandardMaterial color={BROWN} roughness={0.8} /></mesh>
      </group>
    </group>
  );

  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, GROUND + 0.01, 0]}><circleGeometry args={[1.6, 48]} /><meshBasicMaterial color="#04121f" transparent opacity={0.35} /></mesh>
      <group ref={root}>
        <group ref={hips}>
          {leg(-0.14, thL, knL)}{leg(0.14, thR, knR)}
          <group ref={torso}>
            <mesh position={[0, 0.36, 0]}><capsuleGeometry args={[0.27, 0.2, 8, 16]} /><meshStandardMaterial color={BLUE} roughness={0.6} /></mesh>
            <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.285, 0.285, 0.08, 24]} /><meshStandardMaterial color={BROWN} /></mesh>
            <mesh position={[0.27, 0.02, 0.1]}><boxGeometry args={[0.12, 0.2, 0.14]} /><meshStandardMaterial color="#facc15" /></mesh>
            {arm(-1, shL, elL)}{arm(1, shR, elR, true)}
            <group ref={head} position={[0, 0.92, 0]}>
              <mesh><sphereGeometry args={[0.25, 24, 24]} /><meshStandardMaterial color={SKIN} roughness={0.7} /></mesh>
              {cap(0.28, 0.04)}
              <mesh position={[0, 0.05, 0.2]} rotation={[-0.1, 0, 0]}><boxGeometry args={[0.4, 0.03, 0.3]} /><meshStandardMaterial color={BLUE} /></mesh>
              <mesh position={[0, 0.13, 0.275]}><sphereGeometry args={[0.035, 12, 12]} /><meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" /></mesh>
              <mesh position={[-0.09, -0.02, 0.23]}><sphereGeometry args={[0.035, 12, 12]} /><meshStandardMaterial color="#1a1a1a" /></mesh>
              <mesh position={[0.09, -0.02, 0.23]}><sphereGeometry args={[0.035, 12, 12]} /><meshStandardMaterial color="#1a1a1a" /></mesh>
              <mesh position={[0, -0.09, 0.235]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.07, 0.014, 8, 16, Math.PI]} /><meshStandardMaterial color="#8a2a2a" /></mesh>
            </group>
          </group>
        </group>
      </group>
      <group ref={panel} position={[0, 3, 0]}>
        <mesh><boxGeometry args={[2.7, 1.1, 0.12]} /><meshStandardMaterial color={BLUE} roughness={0.4} /></mesh>
        <mesh position={[0, 0, 0.065]}><planeGeometry args={[2.5, 0.9]} /><meshBasicMaterial map={label} /></mesh>
      </group>
    </>
  );
}

export default function PlumberPush3D() {
  return <Stage3D z={7}><Scene /></Stage3D>;
}
