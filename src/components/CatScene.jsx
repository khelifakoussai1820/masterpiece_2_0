"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

const CAT_COLORS = ["#f7f3ed", "#858b94"];
const CAT_SPACING = 1.5;
const CAT_SPEED = 0.7;

function CatModel({ color, index, count }) {
  const group = useRef();
  const { scene: sourceScene, animations } = useGLTF("/assets/models/Cat.glb");
  const { actions } = useAnimations(animations, group);
  const viewportWidth = useThree((state) => state.viewport.width);

  const cat = useMemo(() => {
    const scene = clone(sourceScene);
    scene.traverse((node) => {
      if (!node.isMesh) return;
      const sourceMaterials = Array.isArray(node.material) ? node.material : [node.material];
      const materials = sourceMaterials.map((material) => {
        const instance = material.clone();
        if (instance.color) instance.color.set(color);
        instance.needsUpdate = true;
        return instance;
      });
      node.material = Array.isArray(node.material) ? materials : materials[0];
    });

    const bounds = new Box3().setFromObject(scene);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = size.y > 0 ? 2.2 / size.y : 1;

    return {
      scene,
      scale,
      offset: center.multiplyScalar(-scale),
      halfWidth: (size.x * scale) / 2,
    };
  }, [color, sourceScene]);

  const leftEdge = -viewportWidth / 2 - cat.halfWidth;
  const rightEdge = viewportWidth / 2 + cat.halfWidth;
  const loopLength = viewportWidth + cat.halfWidth * 2 + CAT_SPACING * (count - 1);

  useEffect(() => {
    if (group.current) group.current.position.x = rightEdge + index * CAT_SPACING;
  }, [index, rightEdge]);

  useFrame((_, delta) => {
    if (!group.current) return;

    group.current.position.x -= CAT_SPEED * delta;
    if (group.current.position.x < leftEdge) {
      group.current.position.x += loopLength;
    }
  });

  useEffect(() => {
    const walkAnimation = Object.keys(actions).find((name) =>
      name.toLowerCase().includes("walk"),
    );
    const animation = actions[walkAnimation] || Object.values(actions)[0];

    if (animation) animation.reset().fadeIn(0.3).play();
    return () => animation?.fadeOut(0.3);
  }, [actions]);

  return (
    <group ref={group}>
      <group position={cat.offset} scale={cat.scale}>
        <primitive object={cat.scene} />
      </group>
    </group>
  );
}

export default function CatScene() {
  return (
    <section className="relative h-screen min-h-[100svh] w-full overflow-hidden bg-[#fff8ef]">
      <Canvas camera={{ position: [0, 0.8, 6], fov: 35 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 5, 3]} intensity={2} />
        {CAT_COLORS.map((color, index) => (
          <CatModel key={`${color}-${index}`} color={color} index={index} count={CAT_COLORS.length} />
        ))}
      </Canvas>
    </section>
  );
}

useGLTF.preload("/assets/models/Cat.glb");
