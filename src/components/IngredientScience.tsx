'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { Beaker, BarChart3, ShieldAlert, Award } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface IngredientInfo {
  id: string;
  name: string;
  chemicalName: string;
  percentage: string;
  density: string;
  role: string;
  description: string;
  clinicalStats: { label: string; value: number }[];
  dermatologistNote: string;
}

const INGREDIENTS: IngredientInfo[] = [
  {
    id: 'snail',
    name: 'Snail Mucin',
    chemicalName: 'Chondroitin Sulfate Complex',
    percentage: '96.3%',
    density: '1.04 g/cm³',
    role: 'Cellular Restoration & Deep Scars Healing',
    description: 'Extracted naturally without harm, this clinical fluid contains glycolic acids, glycoproteins, and copper peptides to catalyze rapid cellular regeneration and rebuild broken collagen fibers.',
    clinicalStats: [
      { label: 'Collagen Renewal', value: 92 },
      { label: 'Scar Texture Refinement', value: 87 },
      { label: 'Epidermal Soothing', value: 94 },
    ],
    dermatologistNote: 'A powerful bio-stimulator that instantly replenishes damaged skin cells and strengthens internal elasticity.',
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    chemicalName: 'Vitamin B3 / Pyridine-3-carboxamide',
    percentage: '15.0%',
    density: '1.40 g/cm³',
    role: 'Sebum Modulation & Pore Shrinking',
    description: 'A clinical concentration of pure Vitamin B3 that targets melanin transfer pathways, reduces oil gland over-activity, and visibly refines dilated pore walls.',
    clinicalStats: [
      { label: 'Pore Tightening', value: 89 },
      { label: 'Sebum Reduction', value: 91 },
      { label: 'Hyperpigmentation Fade', value: 85 },
    ],
    dermatologistNote: 'Acts as an oil-regulatory agent, blocking inflammatory compounds and balancing uneven skin tones.',
  },
  {
    id: 'hyaluronic',
    name: 'Hyaluronic Acid',
    chemicalName: 'Sodium Hyaluronate Polymer',
    percentage: '3.0%',
    density: '1.25 g/cm³',
    role: 'Multi-Depth Hydration & Volume Sealing',
    description: 'A high-performance complex using three molecular weights of Hyaluronic Acid to hydrate all cellular layers, lock in internal moisture reservoirs, and fill dehydration lines.',
    clinicalStats: [
      { label: '72-Hour Moisture Lock', value: 98 },
      { label: 'Dermal Plumping', value: 93 },
      { label: 'Elasticity Boost', value: 86 },
    ],
    dermatologistNote: 'Triple-weight binding polymers hold up to 1,000x their weight in pure hydration, ensuring dermal barrier survival.',
  },
  {
    id: 'ceramides',
    name: 'Ceramides NP / AP / EOP',
    chemicalName: 'Sphingosine-lipid Matrix',
    percentage: '5.0%',
    density: '1.02 g/cm³',
    role: 'Lipid Barrier Synthesis & Moisture Locking',
    description: 'Bio-identical lipids that slip between intercellular spaces to repair the cracked skin barrier, shield against allergens, and lock in vital nutrients.',
    clinicalStats: [
      { label: 'Barrier Shield Fortification', value: 96 },
      { label: 'Dryness Alleviation', value: 95 },
      { label: 'Allergen Defense', value: 90 },
    ],
    dermatologistNote: 'Essential brick-and-mortar lipids. Without ceramides, moisture constantly leaks through trans-epidermal pathways.',
  },
  {
    id: 'centella',
    name: 'Centella Asiatica',
    chemicalName: 'Madecassoside Glycoside',
    percentage: '50.0%',
    density: '1.12 g/cm³',
    role: 'Micro-Vascular Repair & Erythema Relief',
    description: 'Harvested from high-altitude Korean botanicals, Centella stimulates microcirculation, calms thermal skin inflammation, and neutralizes bacterial threats.',
    clinicalStats: [
      { label: 'Redness (Erythema) Calm', value: 94 },
      { label: 'Inflammation Relief', value: 88 },
      { label: 'Acne Healing Time', value: 82 },
    ],
    dermatologistNote: 'Supercharged with Madecassoside to quickly cool down burning skin and soothe active hormonal breakouts.',
  },
  {
    id: 'vitaminc',
    name: 'Vitamin C',
    chemicalName: 'L-Ascorbic Acid Catalyst',
    percentage: '23.0%',
    density: '1.65 g/cm³',
    role: 'Antioxidant Shield & Brightening Booster',
    description: 'Stabilized Ascorbic Acid combined with Vitamin E. It neutralizes free radicals, blocks enzyme tyrosinase to stop spot formation, and returns youthful luster.',
    clinicalStats: [
      { label: 'Dark Spot Erasing', value: 86 },
      { label: 'Radiance Recovery', value: 95 },
      { label: 'Antioxidant Protection', value: 97 },
    ],
    dermatologistNote: 'The gold standard of cell brightening. Highly effective in treating UV-induced oxidation and hyperpigmentation.',
  },
];

export default function IngredientScience() {
  const [activeTab, setActiveTab] = useState<string>('snail');
  const selectedIng = INGREDIENTS.find((i) => i.id === activeTab) || INGREDIENTS[0];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const groupRef = useRef<THREE.Group | null>(null);

  // 1. Initialize persistent WebGL Context, Lights, Camera and Render Loop
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 10;

    // soft laboratory scene lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(2, 4, 5);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x7c8b74, 5, 12);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);

    // Group container for dynamic molecule meshes
    const moleculeGroup = new THREE.Group();
    scene.add(moleculeGroup);
    groupRef.current = moleculeGroup;

    // Interactive mouse rotation tracking
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      targetRotationY = x * 0.55;
      targetRotationX = y * 0.55;
    };

    const handleMouseLeave = () => {
      targetRotationX = 0;
      targetRotationY = 0;
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp rotation based on mouse coordinates
      moleculeGroup.rotation.y += (targetRotationY - moleculeGroup.rotation.y) * 0.08;
      moleculeGroup.rotation.x += (targetRotationX - moleculeGroup.rotation.x) * 0.08;

      // Gentle floating physics
      moleculeGroup.rotation.y += 0.003;
      moleculeGroup.rotation.z = Math.sin(elapsedTime * 0.4) * 0.08;

      // Animate atom scales (crystal growth morph transition)
      moleculeGroup.children.forEach((child) => {
        if (child.userData && 'targetScale' in child.userData) {
          const currentScale = child.scale.x;
          const newScale = THREE.MathUtils.lerp(currentScale, child.userData.targetScale, 0.08);
          child.scale.set(newScale, newScale, newScale);
        }
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);

      moleculeGroup.children.forEach((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, []);

  // 2. Molecule mesh building engine that morphs when activeTab changes
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    // Clear existing children and dispose WebGL geometries/materials
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }

    // Color theme descriptors
    const sageColor = 0x7c8b74;
    const oxygenColor = 0xeb9385; // clinical red-orange
    const nitrogenColor = 0x6d88c2; // clinical cobalt blue
    const carbonColor = 0x444444; // charcoal carbon
    const waterColor = 0x8cc4d6; // translucent light blue

    const atomMaterial = (color: number) =>
      new THREE.MeshPhongMaterial({
        color,
        shininess: 90,
        specular: 0x333333,
      });

    const bondMaterial = new THREE.MeshPhongMaterial({
      color: 0xe7e0d7,
      shininess: 40,
      transparent: true,
      opacity: 0.85,
    });

    const atomGeometry = new THREE.SphereGeometry(0.35, 16, 16);

    const addAtom = (x: number, y: number, z: number, color = sageColor, scale = 1) => {
      const mesh = new THREE.Mesh(
        color === sageColor ? atomGeometry : new THREE.SphereGeometry(0.35 * scale, 16, 16),
        atomMaterial(color)
      );
      mesh.position.set(x, y, z);
      mesh.scale.set(0, 0, 0); // start collapsed for pop scale-in
      mesh.userData = { targetScale: 1 };
      group.add(mesh);
      return mesh;
    };

    const addBond = (pos1: THREE.Vector3, pos2: THREE.Vector3, radius = 0.08) => {
      const direction = new THREE.Vector3().subVectors(pos2, pos1);
      const length = direction.length();
      const geom = new THREE.CylinderGeometry(radius, radius, length, 8);
      
      const mesh = new THREE.Mesh(geom, bondMaterial);
      const center = new THREE.Vector3().addVectors(pos1, pos2).multiplyScalar(0.5);
      mesh.position.copy(center);
      
      direction.normalize();
      const alignAxis = new THREE.Vector3(0, 1, 0);
      const quaternion = new THREE.Quaternion().setFromUnitVectors(alignAxis, direction);
      mesh.setRotationFromQuaternion(quaternion);

      mesh.scale.set(0, 0, 0); // start collapsed
      mesh.userData = { targetScale: 1 };
      group.add(mesh);
      return mesh;
    };

    // Build specific structures
    if (activeTab === 'snail') {
      const pointsA: THREE.Vector3[] = [];
      const pointsB: THREE.Vector3[] = [];
      const turns = 2.0;
      const height = 4.5;
      const radius = 1.6;

      for (let y = -height / 2; y <= height / 2; y += 0.45) {
        const theta = ((y + height / 2) * (turns * Math.PI * 2)) / height;
        const xA = Math.cos(theta) * radius;
        const zA = Math.sin(theta) * radius;
        pointsA.push(new THREE.Vector3(xA, y, zA));

        const xB = Math.cos(theta + Math.PI) * radius;
        const zB = Math.sin(theta + Math.PI) * radius;
        pointsB.push(new THREE.Vector3(xB, y, zB));
      }

      for (let i = 0; i < pointsA.length; i++) {
        addAtom(pointsA[i].x, pointsA[i].y, pointsA[i].z, sageColor);
        if (i > 0) addBond(pointsA[i - 1], pointsA[i]);
      }

      for (let i = 0; i < pointsB.length; i++) {
        addAtom(pointsB[i].x, pointsB[i].y, pointsB[i].z, 0xe7e0d7);
        if (i > 0) addBond(pointsB[i - 1], pointsB[i]);
      }

      for (let i = 0; i < pointsA.length; i += 2) {
        addBond(pointsA[i], pointsB[i], 0.05);
      }

    } else if (activeTab === 'niacinamide') {
      const ringRadius = 1.8;
      const ringPositions: THREE.Vector3[] = [];
      
      for (let i = 0; i < 6; i++) {
        const theta = (i * Math.PI) / 3;
        const x = Math.cos(theta) * ringRadius;
        const y = Math.sin(theta) * ringRadius;
        ringPositions.push(new THREE.Vector3(x, y, 0));
      }

      ringPositions.forEach((pos, idx) => {
        const color = idx === 3 ? nitrogenColor : carbonColor;
        addAtom(pos.x, pos.y, pos.z, color);
      });

      for (let i = 0; i < 6; i++) {
        addBond(ringPositions[i], ringPositions[(i + 1) % 6]);
      }

      const cChainPos = new THREE.Vector3(ringRadius + 1.2, 0.4, 0);
      addAtom(cChainPos.x, cChainPos.y, cChainPos.z, carbonColor);
      addBond(ringPositions[0], cChainPos);

      const oPos = new THREE.Vector3(cChainPos.x + 0.6, cChainPos.y + 1.0, 0);
      addAtom(oPos.x, oPos.y, oPos.z, oxygenColor);
      addBond(cChainPos, oPos, 0.12); // Double bond thicker cylinder

      const nPos = new THREE.Vector3(cChainPos.x + 1.0, cChainPos.y - 0.8, 0);
      addAtom(nPos.x, nPos.y, nPos.z, nitrogenColor);
      addBond(cChainPos, nPos);

    } else if (activeTab === 'hyaluronic') {
      const spacing = 1.35;
      const gridPoints: THREE.Vector3[] = [];

      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          const z = (Math.sin(x * 1.5) + Math.cos(y * 1.5)) * 0.4;
          gridPoints.push(new THREE.Vector3(x * spacing, y * spacing, z));
        }
      }

      gridPoints.forEach((pos, idx) => {
        const color = idx % 3 === 0 ? oxygenColor : (idx % 3 === 1 ? carbonColor : sageColor);
        addAtom(pos.x, pos.y, pos.z, color);
      });

      for (let row = 0; row < 3; row++) {
        addBond(gridPoints[row * 3], gridPoints[row * 3 + 1]);
        addBond(gridPoints[row * 3 + 1], gridPoints[row * 3 + 2]);
      }

      for (let col = 0; col < 3; col++) {
        addBond(gridPoints[col], gridPoints[col + 3]);
        addBond(gridPoints[col + 3], gridPoints[col + 6]);
      }

      const w1 = new THREE.Vector3(-1.8, 2.0, 1.2);
      const w2 = new THREE.Vector3(1.8, -2.0, -1.2);
      const w3 = new THREE.Vector3(0, 0.5, 2.2);

      addAtom(w1.x, w1.y, w1.z, waterColor, 0.85);
      addAtom(w2.x, w2.y, w2.z, waterColor, 0.85);
      addAtom(w3.x, w3.y, w3.z, waterColor, 0.85);

      addBond(gridPoints[0], w1, 0.03);
      addBond(gridPoints[8], w2, 0.03);
      addBond(gridPoints[4], w3, 0.03);

    } else if (activeTab === 'ceramides') {
      const hCenter = new THREE.Vector3(0, 2.0, 0);
      addAtom(hCenter.x, hCenter.y, hCenter.z, nitrogenColor, 1.4);
      
      const hSub1 = new THREE.Vector3(-0.9, 2.6, 0.5);
      const hSub2 = new THREE.Vector3(0.9, 2.6, -0.5);
      addAtom(hSub1.x, hSub1.y, hSub1.z, oxygenColor);
      addAtom(hSub2.x, hSub2.y, hSub2.z, oxygenColor);
      
      addBond(hCenter, hSub1);
      addBond(hCenter, hSub2);

      const tail1Start = new THREE.Vector3(-0.5, 1.2, 0);
      const tail2Start = new THREE.Vector3(0.5, 1.2, 0);
      addAtom(tail1Start.x, tail1Start.y, tail1Start.z, carbonColor);
      addAtom(tail2Start.x, tail2Start.y, tail2Start.z, carbonColor);
      addBond(hCenter, tail1Start);
      addBond(hCenter, tail2Start);

      let prev1 = tail1Start;
      for (let i = 1; i <= 5; i++) {
        const xOffset = i % 2 === 0 ? -0.4 : -1.0;
        const current = new THREE.Vector3(xOffset, 1.2 - i * 0.9, 0);
        addAtom(current.x, current.y, current.z, carbonColor, 0.8);
        addBond(prev1, current);
        prev1 = current;
      }

      let prev2 = tail2Start;
      for (let i = 1; i <= 5; i++) {
        const xOffset = i % 2 === 0 ? 0.4 : 1.0;
        const current = new THREE.Vector3(xOffset, 1.2 - i * 0.9, 0);
        addAtom(current.x, current.y, current.z, sageColor, 0.8);
        addBond(prev2, current);
        prev2 = current;
      }

    } else if (activeTab === 'centella') {
      const hexCenters = [
        new THREE.Vector3(-2.2, 0.6, 0),
        new THREE.Vector3(-0.8, -0.4, 0),
        new THREE.Vector3(0.8, 0.6, 0),
        new THREE.Vector3(2.2, -0.4, 0),
      ];

      hexCenters.forEach((center, idx) => {
        addAtom(center.x, center.y, center.z, idx % 2 === 0 ? carbonColor : sageColor);
        if (idx > 0) addBond(hexCenters[idx - 1], hexCenters[idx]);
        
        for (let i = 0; i < 4; i++) {
          const theta = (i * Math.PI) / 2 + Math.PI / 4;
          const x = center.x + Math.cos(theta) * 0.9;
          const y = center.y + Math.sin(theta) * 0.9;
          const satPos = new THREE.Vector3(x, y, 0.2 * (i % 2 === 0 ? 1 : -1));
          addAtom(satPos.x, satPos.y, satPos.z, carbonColor, 0.8);
          addBond(center, satPos, 0.05);
        }
      });

    } else if (activeTab === 'vitaminc') {
      const ringPositions: THREE.Vector3[] = [];
      const ringRadius = 1.5;
      
      for (let i = 0; i < 5; i++) {
        const theta = (i * Math.PI * 2) / 5 + Math.PI / 2;
        const x = Math.cos(theta) * ringRadius;
        const y = Math.sin(theta) * ringRadius;
        ringPositions.push(new THREE.Vector3(x, y, 0));
      }

      ringPositions.forEach((pos, idx) => {
        const color = idx === 0 ? oxygenColor : carbonColor;
        addAtom(pos.x, pos.y, pos.z, color);
      });

      for (let i = 0; i < 5; i++) {
        addBond(ringPositions[i], ringPositions[(i + 1) % 5]);
      }

      const cPos = ringPositions[1];
      const oPos = new THREE.Vector3(cPos.x + 1.2, cPos.y + 0.8, 0);
      addAtom(oPos.x, oPos.y, oPos.z, oxygenColor);
      addBond(cPos, oPos, 0.12);

      const oh3Pos = new THREE.Vector3(ringPositions[3].x - 0.6, ringPositions[3].y - 1.2, 0.3);
      addAtom(oh3Pos.x, oh3Pos.y, oh3Pos.z, oxygenColor);
      addBond(ringPositions[3], oh3Pos);

      const oh4Pos = new THREE.Vector3(ringPositions[4].x + 0.6, ringPositions[4].y - 1.2, -0.3);
      addAtom(oh4Pos.x, oh4Pos.y, oh4Pos.z, oxygenColor);
      addBond(ringPositions[4], oh4Pos);

      const chainPos = new THREE.Vector3(ringPositions[2].x - 1.1, ringPositions[2].y + 0.6, 0);
      addAtom(chainPos.x, chainPos.y, chainPos.z, carbonColor);
      addBond(ringPositions[2], chainPos);

      const chainOhPos = new THREE.Vector3(chainPos.x - 1.0, chainPos.y + 0.2, 0);
      addAtom(chainOhPos.x, chainOhPos.y, chainOhPos.z, oxygenColor);
      addBond(chainPos, chainOhPos);
    }
  }, [activeTab]);

  return (
    <section id="science-section" className="relative min-h-screen w-full flex items-center py-28 px-6 md:px-12 bg-[#F8F6F2] overflow-hidden select-none">
      {/* Light soft organic glow behind molecules */}
      <div className="absolute right-[5%] bottom-[10%] w-[380px] h-[380px] rounded-full bg-[#7c8b74]/8 blur-[70px] pointer-events-none" />
      <div className="absolute left-[10%] top-[10%] w-[250px] h-[250px] rounded-full bg-[#e7e0d7]/40 blur-[50px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 z-20">
        
        {/* Left Side: Ingredient List Selection (Clinical Terminal style) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          
          <div className="flex items-center gap-2 mb-4 font-mono text-[10px] tracking-[0.25em] text-[#7c8b74] uppercase">
            <Beaker className="w-3.5 h-3.5" />
            <span>Interactive Ingredient Lab</span>
          </div>

          <h2 className="text-[34px] md:text-[50px] font-light font-serif tracking-tight text-[#111111] mb-8 leading-tight">
            Molecular <br />
            Bio-Intelligence
          </h2>

          <div className="flex flex-col gap-3 max-w-sm">
            {INGREDIENTS.map((ing) => (
              <button
                key={ing.id}
                onClick={() => setActiveTab(ing.id)}
                className={`group flex items-center justify-between px-6 py-4 rounded-xl border text-left transition-all duration-300 ${
                  activeTab === ing.id
                    ? 'bg-white border-[#111111] shadow-md translate-x-2'
                    : 'bg-white/40 border-transparent hover:bg-white/80 hover:border-[#e7e0d7]'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[14px] font-semibold text-[#111111] tracking-wide">{ing.name}</span>
                  <span className="text-[10px] font-mono text-[#777777] uppercase tracking-wider">{ing.chemicalName}</span>
                </div>
                <div className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-bold ${
                  activeTab === ing.id ? 'bg-[#7c8b74]/15 text-[#7c8b74]' : 'bg-[#e7e0d7]/30 text-[#777777]'
                }`}>
                  {ing.percentage}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Middle: Interactive 3D WebGL Molecule Visualizer */}
        <div className="lg:col-span-3 h-[300px] lg:h-[400px] flex items-center justify-center relative py-6">
          <div className="w-full max-w-[280px] aspect-square flex items-center justify-center bg-white/45 border border-white/40 backdrop-blur-md rounded-full shadow-2xl relative group hover:bg-white hover:border-[#7c8b74]/30 transition-colors duration-500 z-10 overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            
            {/* Concentric laboratory scanner rings */}
            <div className="absolute inset-2 rounded-full border border-[#7c8b74]/5 pointer-events-none group-hover:border-[#7c8b74]/15 transition-colors duration-500" />
            <div className="absolute inset-[-12px] rounded-full border border-dashed border-[#e7e0d7]/40 pointer-events-none group-hover:border-[#7c8b74]/10 group-hover:animate-spin duration-[40000ms] linear" />
          </div>
        </div>

        {/* Right Side: Interactive Data Sheet */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIng.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-8 rounded-2xl bg-white border border-[#e7e0d7] shadow-xl backdrop-blur-md relative"
            >
              {/* Premium Glow Spot */}
              <div className="absolute top-0 right-0 w-[80px] h-[80px] bg-[radial-gradient(circle_at_top_right,rgba(124,139,116,0.15),transparent_70%)] pointer-events-none" />

              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-[10px] tracking-[0.2em] font-mono text-[#777777] uppercase block mb-1">Active Complex</span>
                  <h3 className="text-[24px] font-medium text-[#111111]">{selectedIng.name}</h3>
                </div>
                <div className="text-right font-mono">
                  <span className="text-[10px] tracking-[0.1em] text-[#777777] block">DENSITY</span>
                  <span className="text-[13px] font-bold text-[#111111]">{selectedIng.density}</span>
                </div>
              </div>

              {/* Formulation Role */}
              <div className="mb-6 pb-6 border-b border-[#F8F6F2]">
                <span className="text-[10px] tracking-[0.2em] font-mono text-[#7c8b74] uppercase block mb-1.5 font-bold">Dermal Role</span>
                <p className="text-[13px] font-medium text-[#111111] leading-relaxed">{selectedIng.role}</p>
              </div>

              {/* Description */}
              <p className="text-[13px] text-[#555555] font-light leading-relaxed mb-6 font-sans">
                {selectedIng.description}
              </p>

              {/* Clinical stats (Animated Bars) */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#777777] uppercase mb-1">
                  <BarChart3 className="w-3.5 h-3.5 text-[#7c8b74]" />
                  <span>Clinical Efficacy (4-Week Study)</span>
                </div>

                {selectedIng.clinicalStats.map((stat, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-medium text-[#111111]">
                      <span>{stat.label}</span>
                      <span className="font-mono text-[#7c8b74]">{stat.value}% Success</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F8F6F2] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.value}%` }}
                        transition={{ duration: 1.2, delay: 0.1 * idx, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#7c8b74] to-[#c7d5c0] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Dermatologist clinical observation */}
              <div className="p-4 rounded-xl bg-[#7c8b74]/8 border border-[#7c8b74]/15 flex gap-3 items-start">
                <Award className="w-4 h-4 text-[#7c8b74] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[9px] tracking-[0.2em] font-mono text-[#7c8b74] font-bold uppercase block">Clinical Observation</span>
                  <p className="text-[11px] text-[#444444] italic leading-relaxed">
                    &ldquo;{selectedIng.dermatologistNote}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
