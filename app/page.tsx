/* eslint-disable react/jsx-no-comment-textnodes */
"use client";
import DepthText from "@/components/DepthText";
import ElectricBorder from "@/components/ElectricBorder";
import GhostCursor from "@/components/GhostCursor";
import SplitText from "@/components/SplitText";
import Image from "next/image";


export default function Home() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };
  return (
    <div className="flex flex-col flex-1 items-center overflow-hidden px-10 justify-center  font-sans bg-black dark:bg-black">
     

      <DepthText
        text="ابو بكر الصديق"
        layers={34}
        depth={2.4}
        faceColor="#EAB308"
        depthColor="#000000"
        tilt={7.5}
        pointerTracking
        className=" p-20"
        smoothing={0.14}
        perspective={900}
        autoOrbit
        orbitSpeed={0.35}
        fontSize="clamp(3rem, 12vw, 7rem)"
        fontWeight={900}
      />

      <ElectricBorder
        color="#7df9ff"
        speed={1}
        chaos={0.12}
        thickness={2}
        style={{ borderRadius: 16 }}
      >
        <div>
          <Image
            src="/characters/abouBaker.png"
            alt="جاري التحميل"
            width={500}
            height={500}
            className="animate-pulse"
            priority
          />
        </div>
      </ElectricBorder>
    </div>
  );
}
