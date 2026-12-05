import React from "react";


import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function ShootingStar() {
  const starRef = useRef();
  const [initialPosition] = useState(() => [
    (Math.random() - 0.5) * 50,
    (Math.random() - 0.5) * 50,
    (Math.random() - 0.5) * 50,
  ]);
  const [velocity] = useState(() => new THREE.Vector3(
    (Math.random() - 0.5) * 1.5,
    (Math.random() - 0.5) * 1.5,
    (Math.random() - 0.5) * 1.5
  ));

  useFrame(() => {
    if (starRef.current) {
      starRef.current.position.add(velocity);

      starRef.current.material.opacity -= 0.01;

      if (starRef.current.material.opacity <= 0) {

        starRef.current.position.set(
          (Math.random() - 0.5) * 50,
          (Math.random() - 0.5) * 50,
          (Math.random() - 0.5) * 50
        );
        starRef.current.material.opacity = 1;
      }
    }
  });

  return (
    <mesh ref={starRef} position={initialPosition}>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshBasicMaterial color="white" transparent opacity={1} />
    </mesh>
  );
}

export default function StarBackground({ starCount = 8000, shootingStars = 3 }) {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ background: "#05050f" }}
    >
      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [0, 0, 1] }}
      >
        <Stars
          radius={100}
          depth={50}
          count={starCount}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        {Array.from({ length: shootingStars }).map((_, idx) => (
          <ShootingStar key={idx} />
        ))}
      </Canvas>
    </div>
  );
}
