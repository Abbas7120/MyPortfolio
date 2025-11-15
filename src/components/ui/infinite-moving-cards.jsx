"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards =  ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className
}) => {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);

  useEffect(() => {
    addAnimation();
  }, []);

  const [start, setStart] = useState(false);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current.appendChild(duplicatedItem);
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (direction === "left") {
      containerRef.current.style.setProperty("--animation-direction", "forwards");
    } else {
      containerRef.current.style.setProperty("--animation-direction", "reverse");
    }
  };

  const getSpeed = () => {
    if (speed === "fast") {
      containerRef.current.style.setProperty("--animation-duration", "20s");
    } else if (speed === "normal") {
      containerRef.current.style.setProperty("--animation-duration", "40s");
    } else {
      containerRef.current.style.setProperty("--animation-duration", "80s");
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className
      )}>
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-5 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}>
        
        {items.map((project, idx) => (
          <li
            key={project.name}
            className="
              relative w-[350px] md:w-[450px] shrink-0 max-w-full
              rounded-2xl 
              border border-zinc-700 
     bg-[linear-gradient(180deg,#111,#222)]


              px-8 py-6 
              shadow-xl shadow-black/20
            "
          >
            <div className="flex flex-col gap-3">
              
              {/* Project Name */}
              <h2 className="text-xl font-semibold text-white">
                {project.name}
              </h2>

              {/* Features */}
              <ul className="text-gray-300 text-sm flex flex-col gap-2">
                {project.features.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>

              {/* Link */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-4 inline-block text-sm
                  text-center
                  bg-amber-500 hover:bg-amber-600
                  text-black font-semibold
                  px-4 py-2 rounded-lg
                  transition-all
                "
              >
                Visit Project 
              </a>
            </div>
          </li>
        ))}

      </ul>
    </div>
  );
};
