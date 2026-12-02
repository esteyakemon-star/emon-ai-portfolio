import { Component, type ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { AdaptivePerformanceProfile } from '../hooks/useAdaptivePerformance';

interface NodeSpec {
  id: number;
  position: [number, number, number];
  scale: number;
  color: string;
  emissive: string;
  isHub?: boolean;
}

interface EdgeSpec {
  curve: THREE.CatmullRomCurve3;
  color: string;
  speed: number;
  phase: number;
}

const NODE_SPECS: NodeSpec[] = [
  // Core AI Brain Hub
  {
    id: 0,
    position: [0.3, 0.1, 0],
    scale: 0.52,
    color: '#00F5D4',
    emissive: '#00F5D4',
    isHub: true,
  },
  // Webhook / Trigger Ring
  {
    id: 1,
    position: [-2.4, 1.35, -0.7],
    scale: 0.28,
    color: '#FF6D5A',
    emissive: '#FF6D5A',
  },
  {
    id: 2,
    position: [-2.6, -1.15, 0.4],
    scale: 0.25,
    color: '#FF6D5A',
    emissive: '#FF6D5A',
  },
  // Multi-LLM Layer
  {
    id: 3,
    position: [-0.85, 1.9, 0.85],
    scale: 0.3,
    color: '#7C3AED',
    emissive: '#7C3AED',
  },
  {
    id: 4,
    position: [-0.6, -1.85, -0.8],
    scale: 0.29,
    color: '#00F5D4',
    emissive: '#00F5D4',
  },
  // Logic & Queue Orchestrator
  {
    id: 5,
    position: [1.65, 1.55, -0.5],
    scale: 0.31,
    color: '#7C3AED',
    emissive: '#7C3AED',
  },
  {
    id: 6,
    position: [1.5, -1.5, 0.9],
    scale: 0.27,
    color: '#00F5D4',
    emissive: '#00F5D4',
  },
  // Output Endpoints (CRM / YouTube / WhatsApp / MIS)
  {
    id: 7,
    position: [3.0, 0.55, 0.35],
    scale: 0.26,
    color: '#FF6D5A',
    emissive: '#FF6D5A',
  },
  {
    id: 8,
    position: [2.85, -0.75, -0.85],
    scale: 0.24,
    color: '#00F5D4',
    emissive: '#00F5D4',
  },
  {
    id: 9,
    position: [0.4, 0.25, 2.1],
    scale: 0.22,
    color: '#7C3AED',
    emissive: '#7C3AED',
  },
  {
    id: 10,
    position: [-0.2, -0.35, -2.0],
    scale: 0.22,
    color: '#00F5D4',
    emissive: '#00F5D4',
  },
];

const EDGE_PAIRS: Array<[number, number, string]> = [
  [1, 0, '#FF6D5A'],
  [2, 0, '#FF6D5A'],
  [1, 3, '#7C3AED'],
  [2, 4, '#00F5D4'],
  [3, 0, '#7C3AED'],
  [4, 0, '#00F5D4'],
  [0, 5, '#7C3AED'],
  [0, 6, '#00F5D4'],
  [5, 7, '#FF6D5A'],
  [6, 8, '#00F5D4'],
  [0, 9, '#7C3AED'],
  [0, 10, '#00F5D4'],
  [3, 5, '#7C3AED'],
  [4, 6, '#00F5D4'],
  [9, 7, '#00F5D4'],
  [10, 8, '#7C3AED'],
];

function buildCurvedEdge(a: [number, number, number], b: [number, number, number], index: number) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const mid = start.clone().lerp(end, 0.5);
  const offset = new THREE.Vector3(
    Math.sin(index * 1.7) * 0.38,
    Math.cos(index * 2.1) * 0.35,
    Math.sin(index * 0.9) * 0.32
  );
  mid.add(offset);
  return new THREE.CatmullRomCurve3([start, mid, end]);
}

function DataPacket({ edge }: { edge: EdgeSpec }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = (clock.getElapsedTime() * edge.speed + edge.phase) % 1;
    const pos = edge.curve.getPointAt(t);
    meshRef.current.position.copy(pos);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.045, 10, 10]} />
      <meshBasicMaterial color={edge.color} toneMapped={false} />
    </mesh>
  );
}

function NeuralPipelineRig({ packetMultiplier }: { packetMultiplier: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, camera } = useThree();

  const edges = useMemo<EdgeSpec[]>(() => {
    return EDGE_PAIRS.map(([fromIdx, toIdx, color], idx) => ({
      curve: buildCurvedEdge(NODE_SPECS[fromIdx].position, NODE_SPECS[toIdx].position, idx),
      color,
      speed: 0.24 + (idx % 4) * 0.06,
      phase: (idx * 0.19) % 1,
    }));
  }, []);

  const visibleEdges = useMemo(() => {
    if (packetMultiplier >= 1) return edges;
    return edges.filter((_, idx) => idx % 2 === 0);
  }, [edges, packetMultiplier]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.11;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.18,
        dt * 3
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.1,
        dt * 3
      );
    }

    // Subtle mouse-parallax camera movement
    const targetCamX = pointer.x * 0.55;
    const targetCamY = pointer.y * 0.35;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, dt * 2.4);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, dt * 2.4);
    camera.lookAt(0.4, 0, 0);
  });

  return (
    <group ref={groupRef} position={[1.15, 0, 0]}>
      {/* Orbital Rings around Central AI Brain */}
      <mesh rotation={[Math.PI / 3, 0.2, 0]} position={[0.3, 0.1, 0]}>
        <torusGeometry args={[1.45, 0.012, 12, 72]} />
        <meshBasicMaterial color="#00F5D4" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.4, -0.35, 0.5]} position={[0.3, 0.1, 0]}>
        <torusGeometry args={[2.15, 0.01, 12, 84]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.25} />
      </mesh>

      {/* Curved Glowing Splines */}
      {edges.map((edge, idx) => (
        <mesh key={`tube-${idx}`}>
          <tubeGeometry args={[edge.curve, 28, 0.014, 8, false]} />
          <meshBasicMaterial color={edge.color} transparent opacity={0.32} />
        </mesh>
      ))}

      {/* Animated Data Packets */}
      {visibleEdges.map((edge, idx) => (
        <DataPacket key={`packet-${idx}`} edge={edge} />
      ))}

      {/* Glass/Metallic AI & Workflow Nodes */}
      {NODE_SPECS.map((node) => (
        <Float
          key={node.id}
          speed={node.isHub ? 1.8 : 1.4}
          rotationIntensity={node.isHub ? 0.45 : 0.25}
          floatIntensity={node.isHub ? 0.22 : 0.35}
        >
          <group position={node.position}>
            {/* Outer Wireframe Shell for AI Hub */}
            {node.isHub && (
              <mesh scale={node.scale * 1.48}>
                <icosahedronGeometry args={[1, 1]} />
                <meshBasicMaterial
                  color="#00F5D4"
                  wireframe
                  transparent
                  opacity={0.35}
                />
              </mesh>
            )}

            {/* Metallic-Glass Core */}
            <mesh scale={node.scale}>
              <icosahedronGeometry args={[1, node.isHub ? 2 : 1]} />
              <meshPhysicalMaterial
                color="#0f172a"
                emissive={node.emissive}
                emissiveIntensity={node.isHub ? 0.55 : 0.42}
                metalness={0.65}
                roughness={0.14}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transparent
                opacity={0.92}
              />
            </mesh>

            {/* Inner Glowing Halo */}
            <mesh scale={node.scale * 1.18}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshBasicMaterial
                color={node.color}
                transparent
                opacity={node.isHub ? 0.14 : 0.09}
                depthWrite={false}
              />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LightweightFallbackScene() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute right-[-10%] top-[12%] h-[420px] w-[420px] rounded-full bg-neural/10 blur-[100px]" />
      <div className="absolute right-[12%] top-[28%] h-[340px] w-[340px] rounded-full bg-violet/15 blur-[95px]" />
      <div className="absolute left-[10%] bottom-[10%] h-[280px] w-[280px] rounded-full bg-coral/10 blur-[90px]" />
    </div>
  );
}

export function Hero3DCanvas({ performance }: { performance: AdaptivePerformanceProfile }) {
  if (!performance.enable3DScene) {
    return <LightweightFallbackScene />;
  }

  return (
    <WebGLErrorBoundary fallback={<LightweightFallbackScene />}>
      <div className="absolute inset-0 pointer-events-none lg:pointer-events-auto">
        <Canvas
          dpr={performance.dpr}
          camera={{ position: [0, 0, 7.2], fov: 46, near: 0.1, far: 50 }}
          gl={{
            antialias: !performance.isMobile,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 5, 5]} intensity={1.8} color="#00F5D4" />
          <pointLight position={[-5, -3, 3]} intensity={1.5} color="#7C3AED" />
          <pointLight position={[2, -4, -3]} intensity={1.2} color="#FF6D5A" />

          <Sparkles
            count={performance.particleCount}
            scale={[11, 7, 6]}
            size={1.6}
            speed={0.3}
            opacity={0.45}
            color="#00F5D4"
          />

          <NeuralPipelineRig packetMultiplier={performance.packetMultiplier} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
