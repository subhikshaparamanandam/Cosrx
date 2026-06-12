'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scientific3DBackground({ opacity = 1 }: { opacity?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const opacityRef = useRef(opacity);

  useEffect(() => {
    opacityRef.current = opacity;
  }, [opacity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- SETUP SCENE, CAMERA, RENDERER ---
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // --- LIGHTS ---
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight('#7c8b74', 1.5, 30);
    pointLight.position.set(0, 0, 5);
    scene.add(pointLight);

    // --- CONSTELLATION GROUP ---
    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    // Node Parameters
    const nodeCount = 35;
    const nodes: THREE.Mesh[] = [];
    const nodePositions: THREE.Vector3[] = [];
    const nodeVelocities: THREE.Vector3[] = [];

    const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
    
    // Aesthetic Material Selection
    const sageMat = new THREE.MeshBasicMaterial({ color: '#7c8b74', transparent: true, opacity: 0.6 });
    const creamMat = new THREE.MeshBasicMaterial({ color: '#e7e0d7', transparent: true, opacity: 0.8 });
    const amberMat = new THREE.MeshBasicMaterial({ color: '#eeddc5', transparent: true, opacity: 0.7 });

    const materials = [sageMat, creamMat, amberMat];

    // Spawn Nodes randomly in a 3D box region
    const boxSizeX = 16;
    const boxSizeY = 10;
    const boxSizeZ = 6;

    for (let i = 0; i < nodeCount; i++) {
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(nodeGeo, mat);
      
      const pos = new THREE.Vector3(
        (Math.random() - 0.5) * boxSizeX,
        (Math.random() - 0.5) * boxSizeY,
        (Math.random() - 0.5) * boxSizeZ
      );
      
      mesh.position.copy(pos);
      constellationGroup.add(mesh);
      nodes.push(mesh);
      nodePositions.push(pos);

      // Low-velocity slow drift
      nodeVelocities.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.004
      ));
    }

    // --- DYNAMIC CHEMICAL BONDS (LINES) ---
    const maxDistance = 3.5;
    const maxBonds = 60;
    
    const lineIndices = new Uint16Array(maxBonds * 2);
    const linePositions = new Float32Array(nodeCount * 3);
    
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setIndex(new THREE.BufferAttribute(lineIndices, 1));
    
    const lineMat = new THREE.LineBasicMaterial({
      color: '#7c8b74',
      transparent: true,
      opacity: 0.25,
      linewidth: 1,
    });
    
    const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
    constellationGroup.add(lineMesh);

    // --- FLOATING NUTRIENTS (BACKGROUND DUST) ---
    const dustCount = 40;
    const dustGeo = new THREE.SphereGeometry(0.04, 8, 8);
    const dustMat = new THREE.MeshBasicMaterial({
      color: '#7c8b74',
      transparent: true,
      opacity: 0.35,
    });

    const dustGroup = new THREE.Group();
    scene.add(dustGroup);

    const dustData: { mesh: THREE.Mesh; speedY: number; seed: number }[] = [];

    for (let i = 0; i < dustCount; i++) {
      const dMesh = new THREE.Mesh(dustGeo, dustMat);
      dMesh.position.set(
        (Math.random() - 0.5) * boxSizeX,
        (Math.random() - 0.5) * boxSizeY,
        (Math.random() - 0.5) * boxSizeZ
      );
      dustGroup.add(dMesh);
      dustData.push({
        mesh: dMesh,
        speedY: 0.003 + Math.random() * 0.006,
        seed: Math.random() * 100,
      });
    }

    // --- MOUSE PARALLAX ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);

      if (opacityRef.current === 0) {
        return;
      }

      const time = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Parallax rotation and translation
      constellationGroup.rotation.y = time * 0.03 + (mouseX * 0.2);
      constellationGroup.rotation.x = time * 0.01 + (mouseY * 0.15);
      
      constellationGroup.position.x = mouseX * 0.8;
      constellationGroup.position.y = mouseY * 0.5;

      // Update Node positions & boundary check
      for (let i = 0; i < nodeCount; i++) {
        const pos = nodePositions[i];
        const vel = nodeVelocities[i];

        pos.add(vel);

        // Soft boundary wraps
        if (Math.abs(pos.x) > boxSizeX / 2) vel.x *= -1;
        if (Math.abs(pos.y) > boxSizeY / 2) vel.y *= -1;
        if (Math.abs(pos.z) > boxSizeZ / 2) vel.z *= -1;

        nodes[i].position.copy(pos);

        // Put position into float array for line mesh
        linePositions[i * 3] = pos.x;
        linePositions[i * 3 + 1] = pos.y;
        linePositions[i * 3 + 2] = pos.z;
      }

      // Re-calculate chemical bonds dynamically based on node distance
      let bondIdx = 0;
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const dist = nodePositions[i].distanceTo(nodePositions[j]);
          if (dist < maxDistance && bondIdx < maxBonds) {
            lineIndices[bondIdx * 2] = i;
            lineIndices[bondIdx * 2 + 1] = j;
            bondIdx++;
          }
        }
      }

      // Nullify remainder indices
      for (let i = bondIdx; i < maxBonds; i++) {
        lineIndices[i * 2] = 0;
        lineIndices[i * 2 + 1] = 0;
      }

      lineGeo.index!.needsUpdate = true;
      lineGeo.getAttribute('position').needsUpdate = true;

      // Drifting background dust
      dustData.forEach((d) => {
        d.mesh.position.y += d.speedY;
        d.mesh.position.x += Math.sin(time + d.seed) * 0.001;

        if (d.mesh.position.y > boxSizeY / 2) {
          d.mesh.position.y = -boxSizeY / 2;
          d.mesh.position.x = (Math.random() - 0.5) * boxSizeX;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // --- RESIZE ---
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- CLEANUP ---
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      nodeGeo.dispose();
      sageMat.dispose();
      creamMat.dispose();
      amberMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden transition-opacity duration-100"
      style={{ opacity }}
    />
  );
}
