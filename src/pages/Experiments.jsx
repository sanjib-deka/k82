import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';

const Box = (props) => {
    const mesh = useRef();
    const [hovered, setHover] = useState(false);
    const [active, setActive] = useState(false);

    useFrame((state, delta) => {
        mesh.current.rotation.x += delta * 0.5;
        mesh.current.rotation.y += delta * 0.2;
    });

    return (
        <mesh
            {...props}
            ref={mesh}
            scale={active ? 1.5 : 1}
            onClick={() => setActive(!active)}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
        >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={hovered ? '#D3FD50' : '#ffffff'} wireframe />
        </mesh>
    );
};

const Experiments = () => {
    return (
        <div className="w-full h-screen bg-black relative">
            <div className="absolute top-32 left-6 lg:left-20 z-10 pointer-events-none">
                <h1 className="text-[10vw] lg:text-[6vw] uppercase font-[font2] text-white leading-none">
                    Digital<br />Lab
                </h1>
                <p className="text-zinc-500 mt-4 font-[font1] max-w-sm">
                    Interactive experiments and WebGL playground. <br /> Drag to rotate. Click to scale.
                </p>
            </div>

            <Canvas className="w-full h-full">
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                <pointLight position={[-10, -10, -10]} />

                <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
                    <Box position={[-1.2, 0, 0]} />
                    <Box position={[1.2, 0, 0]} />
                    <Box position={[0, -1.2, 0]} />
                    <Box position={[0, 1.2, 0]} />
                </Float>

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
};

export default Experiments;
