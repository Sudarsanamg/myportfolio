"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Grid,
  Instance,
  Instances,
  Lightformer,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { SceneFallback } from "./SceneFallback";
import { SceneBoundary } from "./SceneBoundary";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

type Vec3 = [number, number, number];

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

const codeSamples = [
  [
    "const campaign = await prisma.campaign.findMany({",
    "  where: { status: 'ACTIVE' },",
    "  include: { product: true, orders: true },",
    "});",
    "",
    "if (!campaign.length) return notFound();",
    "",
    "export default async function Page() {",
    "  const data = await getCampaigns();",
    "  return <Dashboard data={data} />;",
    "}",
  ],
  [
    "export async function POST(request: Request) {",
    "  const body = schema.parse(await request.json());",
    "  const order = await createOrder(body);",
    "",
    "  await publish('order.created', order);",
    "",
    "  return Response.json(order, {",
    "    status: 201,",
    "    headers: { 'x-trace': order.id },",
    "  });",
    "}",
  ],
];

function createCodeTexture(seed: number, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 448;
  const context = canvas.getContext("2d");

  if (!context) return new THREE.CanvasTexture(canvas);

  const background = context.createLinearGradient(0, 0, 768, 448);
  background.addColorStop(0, "#060911");
  background.addColorStop(0.55, "#080c17");
  background.addColorStop(1, "#0a0d1c");
  context.fillStyle = background;
  context.fillRect(0, 0, 768, 448);

  context.fillStyle = "rgba(255,255,255,0.032)";
  context.fillRect(0, 0, 768, 34);

  const dots = ["#f87171", "#fbbf24", "#34d399"];
  dots.forEach((color, index) => {
    context.beginPath();
    context.arc(22 + index * 18, 17, 4, 0, Math.PI * 2);
    context.fillStyle = color;
    context.globalAlpha = 0.6;
    context.fill();
  });
  context.globalAlpha = 1;

  context.fillStyle = "rgba(255,255,255,0.28)";
  context.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.fillText(
    seed === 0 ? "apps/web/dashboard/page.tsx" : "apps/api/routes/orders.ts",
    96,
    21
  );

  context.fillStyle = "rgba(125,155,255,0.06)";
  context.fillRect(0, 34, 768, 1);

  const lines = codeSamples[seed % codeSamples.length];
  const keywords =
    /^(const|await|async|function|return|export|default|if|from|new|where|include|status|request|order|data)$/;
  let y = 78;

  context.font = "500 15px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.textBaseline = "alphabetic";

  lines.forEach((line, lineIndex) => {
    context.fillStyle = "rgba(255,255,255,0.16)";
    context.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
    context.fillText(String(lineIndex + 1).padStart(2, "0"), 22, y);

    let x = 58;
    context.font = "500 15px ui-monospace, SFMono-Regular, Menlo, monospace";
    const tokens = line.split(/(\s+)/);

    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        x += context.measureText(token).width;
        return;
      }
      if (x > 724) return;

      if (token.startsWith("//")) {
        context.fillStyle = "#59647e";
      } else if (keywords.test(token)) {
        context.fillStyle = "#c4b5fd";
      } else if (/^['"`].*['"`]/.test(token)) {
        context.fillStyle = "#7dd3fc";
      } else if (token === "<Dashboard" || token === "<" || token === ">") {
        context.fillStyle = accent;
      } else if (/^[A-Z]/.test(token)) {
        context.fillStyle = accent;
      } else {
        context.fillStyle = "#b9c1d4";
      }

      context.fillText(token, x, y);
      x += context.measureText(token).width;
    });

    y += 30;
  });

  context.fillStyle = accent;
  context.globalAlpha = 0.6;
  context.fillRect(58, y - 18, 8, 17);
  context.globalAlpha = 1;

  for (let lineY = 0; lineY < 448; lineY += 4) {
    context.fillStyle = "rgba(0,0,0,0.08)";
    context.fillRect(0, lineY, 768, 1);
  }

  const glow = context.createRadialGradient(640, 90, 10, 640, 90, 380);
  glow.addColorStop(0, accent);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  context.globalAlpha = 0.05;
  context.fillStyle = glow;
  context.fillRect(0, 0, 768, 448);
  context.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function screenAccent(color: string) {
  return color;
}

function Monitor({
  position,
  rotation,
  accent,
  seed,
}: {
  position: Vec3;
  rotation: Vec3;
  accent: string;
  seed: number;
}) {
  const texture = useMemo(() => createCodeTexture(seed, accent), [seed, accent]);
  const lightRef = useRef<THREE.PointLight>(null);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    lightRef.current.intensity =
      2.1 + Math.sin(clock.elapsedTime * 1.8 + seed) * 0.16;
  });

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox
        args={[2.24, 1.36, 0.1]}
        radius={0.045}
        smoothness={3}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0a0d15" metalness={0.85} roughness={0.28} />
      </RoundedBox>

      <mesh position={[0, 0.02, 0.058]}>
        <planeGeometry args={[2.04, 1.16]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.02, 0.062]}>
        <planeGeometry args={[2.04, 1.16]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.045}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        ref={lightRef}
        position={[0, 0.05, 0.55]}
        color={accent}
        intensity={2.1}
        distance={3.2}
        decay={2}
      />

      <mesh position={[0, -0.8, -0.08]} castShadow>
        <boxGeometry args={[0.12, 0.36, 0.1]} />
        <meshStandardMaterial color="#111625" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.98, -0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.045, 0.36]} />
        <meshStandardMaterial color="#0c101b" metalness={0.75} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Desk() {
  const legPositions: Vec3[] = [
    [-2.6, -1.86, -1.02],
    [2.6, -1.86, -1.02],
    [-2.6, -1.86, 1.02],
    [2.6, -1.86, 1.02],
  ];

  return (
    <group>
      <RoundedBox
        args={[5.9, 0.15, 2.65]}
        radius={0.05}
        smoothness={4}
        position={[0, -1.2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0e1119" metalness={0.4} roughness={0.55} />
      </RoundedBox>

      <RoundedBox
        args={[5.94, 0.035, 2.69]}
        radius={0.02}
        position={[0, -1.13, 0]}
        castShadow
      >
        <meshStandardMaterial
          color="#1a2240"
          metalness={0.65}
          roughness={0.3}
          emissive="#0c142c"
          emissiveIntensity={0.5}
        />
      </RoundedBox>

      {legPositions.map((position, index) => (
        <mesh key={index} position={position} castShadow receiveShadow>
          <boxGeometry args={[0.075, 1.42, 0.075]} />
          <meshStandardMaterial color="#0a0c12" metalness={0.75} roughness={0.4} />
        </mesh>
      ))}

      <mesh position={[0, -1.42, -1.02]} castShadow>
        <boxGeometry args={[5.1, 0.05, 0.05]} />
        <meshStandardMaterial color="#0a0c12" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Keyboard() {
  const keys = useMemo(() => {
    const items: { position: Vec3; accent: boolean }[] = [];
    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < 14; column += 1) {
        const wide = row === 3;
        items.push({
          position: [(column - 6.5) * 0.119, 0.048, (row - 1.5) * 0.118],
          accent: wide && (column < 2 || column > 11),
        });
      }
    }
    return items;
  }, []);

  return (
    <group position={[0, -1.085, 0.72]}>
      <RoundedBox
        args={[1.82, 0.075, 0.56]}
        radius={0.03}
        smoothness={3}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0a0d14" metalness={0.65} roughness={0.45} />
      </RoundedBox>

      <Instances limit={60} range={keys.length}>
        <boxGeometry args={[0.096, 0.034, 0.096]} />
        <meshStandardMaterial roughness={0.55} metalness={0.25} />
        {keys.map((key, index) => (
          <Instance
            key={index}
            position={key.position}
            color={key.accent ? "#3d5cff" : "#1b2130"}
          />
        ))}
      </Instances>

      <mesh position={[0, -0.02, 0.11]}>
        <planeGeometry args={[1.7, 0.05]} />
        <meshBasicMaterial
          color="#5b7cff"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Mouse() {
  return (
    <group position={[2.18, -1.07, 0.78]} rotation={[0, -0.22, 0]}>
      <RoundedBox
        args={[0.28, 0.085, 0.45]}
        radius={0.04}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0b0e17" metalness={0.6} roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0.045, -0.11]}>
        <boxGeometry args={[0.045, 0.016, 0.09]} />
        <meshStandardMaterial
          color="#26304a"
          metalness={0.6}
          roughness={0.3}
          emissive="#3d5cff"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[0, 0.046, 0]}>
        <planeGeometry args={[0.02, 0.3]} />
        <meshBasicMaterial color="#6f8dff" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function Mug() {
  return (
    <group position={[-2.28, -0.9825, 0.72]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.13, 0.26, 24]} />
        <meshStandardMaterial color="#101522" metalness={0.2} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.135, 0]}>
        <cylinderGeometry args={[0.125, 0.125, 0.01, 24]} />
        <meshStandardMaterial color="#1b2233" metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[0.17, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.075, 0.022, 10, 24]} />
        <meshStandardMaterial color="#101522" metalness={0.3} roughness={0.5} />
      </mesh>
    </group>
  );
}

function Notebook() {
  return (
    <group position={[1.55, -1.095, 0.98]} rotation={[0, -0.3, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.035, 0.86]} />
        <meshStandardMaterial color="#0c101a" metalness={0.1} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.024, 0]}>
        <boxGeometry args={[0.56, 0.008, 0.8]} />
        <meshStandardMaterial color="#141a28" roughness={0.9} />
      </mesh>
      <mesh position={[0.08, 0.035, 0]} rotation={[0, 0.1, 0]}>
        <boxGeometry args={[0.012, 0.012, 0.62]} />
        <meshStandardMaterial
          color="#5d7cff"
          emissive="#3d5cff"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

function Plant() {
  return (
    <group position={[-2.62, -0.9925, -0.5]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.12, 0.24, 18]} />
        <meshStandardMaterial color="#11151f" metalness={0.3} roughness={0.6} />
      </mesh>
      {[
        [-0.08, 0.24, 0.02],
        [0.09, 0.29, -0.03],
        [0.01, 0.36, 0.06],
        [-0.03, 0.4, -0.06],
      ].map((position, index) => (
        <mesh
          key={index}
          position={position as Vec3}
          rotation={[index * 0.4, index * 0.8, index * 0.2]}
          castShadow
        >
          <icosahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color="#15392f"
            roughness={0.7}
            metalness={0.1}
            emissive="#0d2a24"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function createPanelTexture(label: string, sublabel: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 176;
  const context = canvas.getContext("2d");

  if (!context) return new THREE.CanvasTexture(canvas);

  roundedRect(context, 8, 8, 368, 160, 22);
  context.fillStyle = "rgba(7,10,19,0.9)";
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = accent;
  context.globalAlpha = 0.55;
  context.stroke();
  context.globalAlpha = 1;

  context.beginPath();
  context.arc(38, 44, 5, 0, Math.PI * 2);
  context.fillStyle = accent;
  context.fill();

  context.fillStyle = "rgba(255,255,255,0.92)";
  context.font = "600 42px Arial, Helvetica, sans-serif";
  context.fillText(label, 34, 112);

  context.fillStyle = accent;
  context.font = "500 17px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.globalAlpha = 0.8;
  context.fillText(sublabel, 36, 144);
  context.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function HoloPanel({
  position,
  rotation,
  label,
  sublabel,
  accent,
  size = [0.92, 0.42],
}: {
  position: Vec3;
  rotation: Vec3;
  label: string;
  sublabel: string;
  accent: string;
  size?: [number, number];
}) {
  const texture = useMemo(
    () => createPanelTexture(label, sublabel, accent),
    [label, sublabel, accent]
  );

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.55}>
      <group position={position} rotation={rotation}>
        <mesh>
          <planeGeometry args={size} />
          <meshBasicMaterial
            map={texture}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingElements() {
  return (
    <>
      <HoloPanel
        position={[-2.55, 1.85, -0.6]}
        rotation={[0.05, 0.35, 0.04]}
        label="API"
        sublabel="POST /orders · 201"
        accent="#7d9bff"
      />
      <HoloPanel
        position={[2.5, 2.05, -0.9]}
        rotation={[0.02, -0.4, -0.03]}
        label="SQL"
        sublabel="prisma · postgres"
        accent="#a78bfa"
        size={[0.88, 0.4]}
      />
      <HoloPanel
        position={[2.25, 0.85, 1.1]}
        rotation={[-0.05, -0.45, 0.02]}
        label="UI"
        sublabel="react · r3f"
        accent="#7dd3fc"
        size={[0.8, 0.36]}
      />

      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.7}>
        <group position={[-2.85, 0.7, 0.2]} rotation={[0.4, 0.2, 0.1]}>
          <mesh castShadow>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial
              color="#0b1120"
              metalness={0.9}
              roughness={0.18}
              emissive="#3d5cff"
              emissiveIntensity={0.4}
            />
          </mesh>
          <mesh scale={1.06}>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshBasicMaterial
              color="#8ea6ff"
              wireframe
              transparent
              opacity={0.4}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={1.35} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh position={[2.9, 1.25, 0.4]} rotation={[0.9, 0.3, 0.2]} castShadow>
          <torusGeometry args={[0.26, 0.075, 18, 48]} />
          <meshStandardMaterial
            color="#0d1222"
            metalness={0.9}
            roughness={0.2}
            emissive="#7c3aed"
            emissiveIntensity={0.35}
          />
        </mesh>
      </Float>

      <Float speed={1.7} rotationIntensity={0.7} floatIntensity={0.8}>
        <group position={[-2.35, 2.5, -1.2]} rotation={[0.2, 0.4, 0.3]}>
          <mesh castShadow>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial
              color="#0b1020"
              metalness={0.8}
              roughness={0.25}
              emissive="#22d3ee"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.3}>
        <mesh position={[0, 0.4, -2.4]} rotation={[0.3, 0.2, 0]}>
          <sphereGeometry args={[2.3, 24, 16]} />
          <meshBasicMaterial
            color="#4c64c8"
            wireframe
            transparent
            opacity={0.055}
          />
        </mesh>
      </Float>
    </>
  );
}

function Workspace() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!group.current) return;

    const targetY = pointer.x * 0.17;
    const targetX = -pointer.y * 0.06;
    const targetPositionY = Math.sin(state.clock.elapsedTime * 0.35) * 0.02 - 0.18;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      2.5,
      delta
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      2.5,
      delta
    );
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      targetPositionY,
      2.5,
      delta
    );
  });

  return (
    <group ref={group} position={[0, -0.18, 0]} scale={1.02}>
      <ambientLight intensity={0.32} />
      <hemisphereLight args={["#9db4ff", "#05060a", 0.35]} />
      <spotLight
        position={[4.5, 6, 5]}
        angle={0.5}
        penumbra={1}
        intensity={70}
        color="#a8bdff"
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0002}
      />
      <pointLight position={[-4.5, 2.2, 0.5]} intensity={22} color="#8b5cf6" distance={11} decay={2} />
      <pointLight position={[4, 1.6, -1]} intensity={13} color="#38bdf8" distance={9} decay={2} />

      <Desk />
      <Monitor
        position={[-1.22, -0.11, -0.34]}
        rotation={[0, 0.16, 0]}
        accent={screenAccent("#7d9bff")}
        seed={0}
      />
      <Monitor
        position={[1.22, -0.11, -0.34]}
        rotation={[0, -0.16, 0]}
        accent={screenAccent("#a78bfa")}
        seed={1}
      />
      <Keyboard />
      <Mouse />
      <Mug />
      <Notebook />
      <Plant />
      <FloatingElements />

      <Sparkles
        count={85}
        scale={[9, 4.5, 5]}
        size={1.7}
        speed={0.22}
        opacity={0.5}
        color="#9db4ff"
      />
      <Sparkles
        count={40}
        scale={[7, 3.8, 4]}
        size={1.2}
        speed={0.16}
        opacity={0.35}
        color="#c4b5fd"
      />

      <Grid
        position={[0, -2.55, 0]}
        args={[16, 16]}
        cellSize={0.35}
        cellThickness={0.5}
        cellColor="#172142"
        sectionSize={1.75}
        sectionThickness={0.8}
        sectionColor="#26376b"
        fadeDistance={17}
        fadeStrength={1.2}
        infiniteGrid
      />

      <ContactShadows
        position={[0, -2.54, 0]}
        opacity={0.55}
        scale={13}
        blur={2.7}
        far={4.2}
        color="#000000"
      />

      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={1.8}
          position={[0, 5, -9]}
          scale={[12, 12, 1]}
          color="#9db4ff"
        />
        <Lightformer
          intensity={1.1}
          position={[-6, 1, -2]}
          scale={[10, 3, 1]}
          color="#8b5cf6"
        />
        <Lightformer
          intensity={0.9}
          position={[6, 1, -2]}
          scale={[10, 3, 1]}
          color="#38bdf8"
        />
        <Lightformer
          intensity={0.6}
          position={[0, -4, 2]}
          scale={[10, 10, 1]}
          color="#1b2450"
        />
      </Environment>
    </group>
  );
}

export default function HeroScene() {
  const webgl = useWebGLSupport();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (webgl !== true) {
    return <SceneFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[26px] border border-white/10 bg-[radial-gradient(70%_60%_at_50%_45%,#0b1022_0%,#060810_72%)] ring-glow"
    >
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute left-5 top-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
          Workspace / live
        </div>
        <div className="absolute right-5 top-4 font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
          Move cursor to orbit
        </div>
        <span className="absolute left-3 top-3 h-5 w-5 border-l border-t border-white/20" />
        <span className="absolute right-3 top-3 h-5 w-5 border-r border-t border-white/20" />
        <span className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-white/20" />
        <span className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-white/20" />
      </div>

      <SceneBoundary>
        <Canvas
          shadows
          dpr={[1, 1.6]}
          frameloop={inView ? "always" : "never"}
          camera={{ position: [0, 2.1, 9.6], fov: 41 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
          }}
          className="!absolute inset-0"
        >
          <Suspense fallback={null}>
            <Workspace />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
