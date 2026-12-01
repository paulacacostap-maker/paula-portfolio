import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture() {
  const sculpture = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (sculpture.current) {
      sculpture.current.rotation.x += delta * 0.12;
      sculpture.current.rotation.y += delta * 0.2;
      sculpture.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
    }

    if (ring.current) {
      ring.current.rotation.x += delta * 0.1;
      ring.current.rotation.y -= delta * 0.16;
    }
  });

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh ref={sculpture} scale={1.35}>
          <torusKnotGeometry args={[0.85, 0.27, 220, 32, 2, 5]} />
          <MeshDistortMaterial
            color="#c9cbd0"
            metalness={1}
            roughness={0.13}
            distort={0.12}
            speed={1.5}
          />
        </mesh>
      </Float>

      <mesh ref={ring} rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[1.8, 0.012, 16, 160]} />
        <meshStandardMaterial color="#dce0e8" metalness={1} roughness={0.2} />
      </mesh>

      <Sparkles
        count={65}
        scale={5}
        size={2}
        speed={0.25}
        opacity={0.55}
        color="#cbd5e1"
      />
    </group>
  );
}

export default function SplineHero() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 4, 5]} intensity={2.5} />
        <pointLight position={[-4, -2, 3]} intensity={3} color="#9bbcff" />
        <pointLight position={[3, 2, -3]} intensity={2} color="#ffffff" />

        <Environment preset="studio" />

        <Sculpture />
      </Canvas>
    </div>
  );
}
