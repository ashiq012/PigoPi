import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import image11 from "../assets/Features/image11.jpg";
import image16 from "../assets/Features/image16.jpg";
import image13 from "../assets/Features/image13.png";
import image14 from "../assets/Features/image14.png";
import image15 from "../assets/Features/image15.jpg";

const Features = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const speed = 100; // lower = faster

    gsap.to(slider, {
      xPercent: -100,
      duration: speed,
      ease: "none",
      repeat: -1,
    });
  }, []);

  const images = [image14, image11, image16, image15, image13];

  return (
    <div className="w-full bg-gradient-to-r from-[#0e1934] via-[#2e044e] to-[#142d74] py-10 overflow-hidden flex justify-center">
      <div className="flex gap-6 w-max" ref={sliderRef}>
        {[...images, ...images].map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            className="h-[45vh] sm:h-[55vh] lg:h-[60vh] rounded-xl shadow-lg select-none"
            draggable="false"
          />
        ))}
      </div>
    </div>
  );
};

export default Features;
