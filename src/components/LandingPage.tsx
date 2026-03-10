'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

interface LandingPageProps {
    onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
    const mountRef = useRef<HTMLDivElement>(null);
    const animFrameRef = useRef<number>(0);
    const [isExiting, setIsExiting] = useState(false);
    const [showPulse, setShowPulse] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setShowPulse(true), 2000);
        return () => clearTimeout(t);
    }, []);

    const handleStart = useCallback(() => {
        setIsExiting(true);
        setTimeout(() => onStart(), 1200);
    }, [onStart]);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a0f1e, 0.035);

        const w = mount.clientWidth;
        const h = mount.clientHeight;
        const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
        camera.position.set(0, 0, 5);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x0a0f1e, 1);
        mount.appendChild(renderer.domElement);

        const globeGeo = new THREE.SphereGeometry(2, 64, 64);
        const globeMat = new THREE.MeshPhongMaterial({
            color: 0x0a1628,
            emissive: 0x0d1f3c,
            specular: 0x3b82f6,
            shininess: 40,
            transparent: true,
            opacity: 0.85,
        });
        const globe = new THREE.Mesh(globeGeo, globeMat);
        scene.add(globe);

        const wireGeo = new THREE.SphereGeometry(2.01, 24, 24);
        const wireMat = new THREE.MeshBasicMaterial({ color: 0x1e3a5f, wireframe: true, transparent: true, opacity: 0.25 });
        const wire = new THREE.Mesh(wireGeo, wireMat);
        scene.add(wire);

        const atmGeo = new THREE.SphereGeometry(2.15, 64, 64);
        const atmMat = new THREE.MeshBasicMaterial({ color: 0x1a4b8a, transparent: true, opacity: 0.08, side: THREE.FrontSide });
        const atmosphere = new THREE.Mesh(atmGeo, atmMat);
        scene.add(atmosphere);

        const nodeCount = 80;
        const nodeMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c });
        const nodePositions: THREE.Vector3[] = [];

        for (let i = 0; i < nodeCount; i++) {
            const phi = Math.acos(-1 + (2 * i) / nodeCount);
            const theta = Math.sqrt(nodeCount * Math.PI) * phi;
            const pos = new THREE.Vector3(
                2.02 * Math.sin(phi) * Math.cos(theta),
                2.02 * Math.sin(phi) * Math.sin(theta),
                2.02 * Math.cos(phi)
            );
            nodePositions.push(pos);
            const nodeGeo = new THREE.SphereGeometry(0.025, 8, 8);
            const node = new THREE.Mesh(nodeGeo, nodeMat);
            node.position.copy(pos);
            scene.add(node);
        }

        const lineMat = new THREE.LineBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.3 });
        for (let i = 0; i < nodeCount; i++) {
            for (let j = i + 1; j < nodeCount; j++) {
                if (nodePositions[i].distanceTo(nodePositions[j]) < 1.2 && Math.random() > 0.5) {
                    const lineGeo = new THREE.BufferGeometry().setFromPoints([nodePositions[i], nodePositions[j]]);
                    scene.add(new THREE.Line(lineGeo, lineMat));
                }
            }
        }

        const arcGroup = new THREE.Group();
        scene.add(arcGroup);

        const createArc = (p1: THREE.Vector3, p2: THREE.Vector3, color: number) => {
            const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(2.8);
            const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
            const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
            const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.4 });
            return new THREE.Line(geo, mat);
        };

        for (let i = 0; i < 15; i++) {
            const i1 = Math.floor(Math.random() * nodeCount);
            const i2 = Math.floor(Math.random() * nodeCount);
            if (i1 !== i2) arcGroup.add(createArc(nodePositions[i1], nodePositions[i2], i % 2 === 0 ? 0xc9a84c : 0x3b82f6));
        }

        const particleCount = 300;
        const particleGeo = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            const r = 3 + Math.random() * 8;
            const phi = Math.random() * Math.PI * 2;
            const theta = Math.random() * Math.PI;
            positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
            positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
            positions[i * 3 + 2] = r * Math.cos(theta);
        }
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMat = new THREE.PointsMaterial({ color: 0x3b82f6, size: 0.03, transparent: true, opacity: 0.6 });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        scene.add(new THREE.AmbientLight(0x0d1f3c, 2));
        const pointLight1 = new THREE.PointLight(0xc9a84c, 3, 15);
        pointLight1.position.set(5, 5, 5);
        scene.add(pointLight1);
        const pointLight2 = new THREE.PointLight(0x3b82f6, 2, 15);
        pointLight2.position.set(-5, -3, 3);
        scene.add(pointLight2);

        let mouseX = 0, mouseY = 0;
        const handleMouseMove = (e: MouseEvent) => {
            mouseX = (e.clientX / w - 0.5) * 0.5;
            mouseY = (e.clientY / h - 0.5) * 0.5;
        };
        window.addEventListener('mousemove', handleMouseMove);

        const handleResize = () => {
            const nw = mount.clientWidth, nh = mount.clientHeight;
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
        };
        window.addEventListener('resize', handleResize);

        let time = 0;
        const animate = () => {
            animFrameRef.current = requestAnimationFrame(animate);
            time += 0.005;
            globe.rotation.y += 0.002;
            wire.rotation.y += 0.002;
            atmosphere.rotation.y -= 0.001;
            arcGroup.rotation.y += 0.001;
            particles.rotation.y -= 0.0005;
            camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.05;
            camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);
            atmosphere.scale.setScalar(1 + Math.sin(time * 2) * 0.02);
            pointLight1.intensity = 3 + Math.sin(time * 1.5) * 0.5;
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
            renderer.dispose();
        };
    }, []);

    return (
        <AnimatePresence>
            {!isExiting ? (
                <motion.div
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center"
                    style={{ background: '#0a0f1e' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 1, ease: 'easeInOut' }}
                >
                    <div ref={mountRef} className="absolute inset-0" />

                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,15,30,0.6) 100%)' }}
                    />

                    <div className="relative z-10 text-center px-6">
                        <motion.div
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="flex flex-col items-center mb-6"
                        >
                            <div className="relative mb-4">
                                <div
                                    className="w-20 h-20 rounded-2xl flex items-center justify-center"
                                    style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c96b)', boxShadow: '0 0 40px rgba(201,168,76,0.5)' }}
                                >
                                    <span className="text-2xl font-black text-[#0a0f1e]">BNC</span>
                                </div>
                                <div className="absolute -inset-2 rounded-2xl border border-yellow-400/30 animate-ping" style={{ animationDuration: '2s' }} />
                            </div>
                            <h1
                                className="text-xl font-semibold tracking-[0.3em] uppercase"
                                style={{ color: '#c9a84c', textShadow: '0 0 20px rgba(201,168,76,0.5)' }}
                            >
                                Business Network Club
                            </h1>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                            className="font-bold leading-tight mb-3"
                            style={{ fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', color: '#f0f4ff', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
                        >
                            Where Businesses Grow
                            <br />
                            <span style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c96b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                Through Connections
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.3, duration: 0.8 }}
                            className="text-slate-400 mb-12"
                            style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}
                        >
                            Connecting Businesses. Creating Opportunities.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.6, duration: 0.6, type: 'spring', stiffness: 200 }}
                        >
                            <button onClick={handleStart} className="relative group" style={{ cursor: 'pointer' }}>
                                <div
                                    className="absolute -inset-4 rounded-full border-2 opacity-40 group-hover:opacity-80 transition-all duration-500"
                                    style={{ borderColor: '#c9a84c', animation: 'spin 8s linear infinite' }}
                                />
                                <div
                                    className="absolute -inset-8 rounded-full border opacity-20 group-hover:opacity-40 transition-all duration-500"
                                    style={{ borderColor: '#c9a84c', animation: 'spin 12s linear infinite reverse' }}
                                />
                                <div
                                    className="relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-105"
                                    style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c96b)', boxShadow: '0 0 40px rgba(201,168,76,0.4), 0 0 80px rgba(201,168,76,0.2)' }}
                                >
                                    <div className="text-center">
                                        <span className="block text-[#0a0f1e] font-black text-xl tracking-widest">START</span>
                                        <span className="block text-[#0a0f1e]/60 text-xs mt-0.5">▶</span>
                                    </div>
                                </div>
                            </button>
                        </motion.div>

                        {showPulse && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="mt-8 text-sm tracking-widest uppercase"
                                style={{ color: '#c9a84c' }}
                            >
                                Click to Enter
                            </motion.p>
                        )}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.2, duration: 0.8 }}
                        className="absolute bottom-8 text-center text-slate-500 text-xs tracking-widest uppercase"
                    >
                        Vijayawada • Andhra Pradesh • India
                        <br />
                        <span style={{ color: '#c9a84c' }}>www.bnc.business</span>
                    </motion.div>

                    <style jsx>{`
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          `}</style>
                </motion.div>
            ) : (
                <motion.div
                    key="exit"
                    className="fixed inset-0 z-50"
                    style={{ background: '#0a0f1e' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                />
            )}
        </AnimatePresence>
    );
}
