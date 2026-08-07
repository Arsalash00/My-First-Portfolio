import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, MeshDistortMaterial } from '@react-three/drei';
import { useRef, Suspense, useEffect } from 'react';
import * as THREE from 'three';

// Coffee cup — lathe geometry
function CoffeeCup() {
  const cupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  // Mouse parallax
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotation.current.y = nx * 0.4;
      targetRotation.current.x = -ny * 0.25;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame((state) => {
    if (cupRef.current) {
      // Slow idle rotation + mouse parallax
      const idleY = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
      cupRef.current.rotation.y +=
        (targetRotation.current.y + idleY - cupRef.current.rotation.y) * 0.05;
      cupRef.current.rotation.x +=
        (targetRotation.current.x - cupRef.current.rotation.x) * 0.05;
    }
  });

  // Cup profile (lathe) — a simple mug shape
  const cupPoints = [
    new THREE.Vector2(0.0, -1.2),
    new THREE.Vector2(1.05, -1.2),
    new THREE.Vector2(1.05, -1.15),
    new THREE.Vector2(1.15, -1.05),
    new THREE.Vector2(1.15, -0.2),
    new THREE.Vector2(1.25, 0.0),
    new THREE.Vector2(1.35, 0.6),
    new THREE.Vector2(1.4, 1.0),
    new THREE.Vector2(1.35, 1.05),
    new THREE.Vector2(1.25, 1.0),
    new THREE.Vector2(1.15, 0.6),
    new THREE.Vector2(1.05, 0.0),
    new THREE.Vector2(0.95, -0.9),
    new THREE.Vector2(0.85, -1.05),
  ];

  // Coffee liquid top
  const saucerPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(2.0, 0.0),
    new THREE.Vector2(2.05, -0.05),
    new THREE.Vector2(2.05, -0.15),
    new THREE.Vector2(1.95, -0.2),
    new THREE.Vector2(0.5, -0.2),
    new THREE.Vector2(0.0, -0.15),
  ];

  return (
    <group ref={cupRef} position={[0, -0.2, 0]}>
      {/* Saucer */}
      <mesh position={[0, -1.35, 0]} rotation={[0, 0, 0]}>
        <latheGeometry args={[saucerPoints, 64]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Cup body */}
      <mesh>
        <latheGeometry args={[cupPoints, 64]} />
        <meshStandardMaterial
          color="#fdf6ec"
          roughness={0.35}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Gold rim */}
      <mesh position={[0, 1.0, 0]}>
        <torusGeometry args={[1.32, 0.04, 16, 64]} />
        <meshStandardMaterial color="#d4af37" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Coffee liquid */}
      <mesh position={[0, 0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.22, 64]} />
        <meshStandardMaterial
          color="#3e1a0f"
          roughness={0.15}
          metalness={0.6}
          emissive="#1a0f0a"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Handle */}
      <mesh position={[1.55, 0.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.12, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#fdf6ec" roughness={0.4} />
      </mesh>

      {/* Steam puffs (animated planes) */}
      <Steam />
    </group>
  );
}

function Steam() {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<THREE.MeshBasicMaterial[]>([]);

  // Create materials once
  if (materialsRef.current.length === 0) {
    materialsRef.current = Array.from({ length: 5 }).map(
      () =>
        new THREE.MeshBasicMaterial({
          color: '#fdf6ec',
          transparent: true,
          opacity: 0.4,
          depthWrite: false,
        })
    );
  }

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const t = (state.clock.elapsedTime * 0.4 + i * 0.7) % 4;
        child.position.y = 1.2 + t * 1.2;
        child.position.x = Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.25;
        child.position.z = Math.cos(state.clock.elapsedTime * 0.5 + i) * 0.15;
        const s = 0.15 + t * 0.08;
        child.scale.set(s, s, s);
        const mat = materialsRef.current[i];
        if (mat) mat.opacity = Math.max(0, 0.5 - t * 0.12);
      });
    }
  });

  return (
    <group ref={groupRef}>
      {materialsRef.current.map((mat, i) => (
        <mesh key={i} material={mat}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
      ))}
    </group>
  );
}

function CoffeeBean({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.008;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={1.2}>
      <mesh ref={ref} position={position} rotation={rotation} scale={0.55}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <MeshDistortMaterial
          color="#3e1a0f"
          roughness={0.4}
          metalness={0.2}
          distort={0.35}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function FloatingBeans() {
  const positions: Array<{ pos: [number, number, number]; rot: [number, number, number] }> = [
    { pos: [-3.2, 1.5, -1], rot: [0.3, 0.5, 0.2] },
    { pos: [3.4, 1.8, -0.5], rot: [0.7, 0.2, 0.9] },
    { pos: [-2.8, -1.2, 1.5], rot: [0.1, 0.8, 0.4] },
    { pos: [3.0, -1.0, 0.5], rot: [0.5, 0.1, 0.7] },
    { pos: [-1.5, 2.5, -2], rot: [0.2, 0.4, 0.6] },
    { pos: [2.0, -2.2, -1.5], rot: [0.8, 0.3, 0.1] },
  ];

  return (
    <>
      {positions.map((b, i) => (
        <CoffeeBean key={i} position={b.pos} rotation={b.rot} />
      ))}
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#fff5e0" />
          <pointLight position={[-4, 3, 2]} intensity={0.8} color="#d4af37" />
          <pointLight position={[4, -2, 3]} intensity={0.5} color="#a67c52" />
          <spotLight
            position={[0, 5, 5]}
            angle={0.4}
            penumbra={0.5}
            intensity={0.8}
            color="#f5e6d3"
          />

          <CoffeeCup />
          <FloatingBeans />

          <ContactShadows
            position={[0, -2.2, 0]}
            opacity={0.5}
            scale={10}
            blur={2.5}
            far={4}
            color="#1a0f0a"
          />

          <Environment preset="sunset" />
        </Suspense>
      </Canvas>
    </div>
  );
}
