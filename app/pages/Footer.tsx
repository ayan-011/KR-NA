"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
 

const Footer = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const krsnaRef = useRef<HTMLDivElement>(null);

  // KR$NA rushes up over the SHUT UP section as it enters the viewport
  const { scrollYProgress: krsnaProgress } = useScroll({
    target: krsnaRef,
    offset: ["start end", "start start"], // animates from "just entering" to "fully in place"
  });

  // Starts 300px below its normal position, rushes to 0 — fast, covers SHUT UP as it moves
  const krsnaY = useTransform(krsnaProgress, [0, 1], [400, 0]);

  return (
    <div ref={containerRef} className="h-fit relative">
      {/* SHUT UP — plain, normal div, no motion, scrolls naturally */}
      <div className="w-full bg-white flex justify-center items-center select-none overflow-hidden relative z-0">
        <h1 className="font-akira text-[9vw] absolute z-10 tracking-tight w-full text-center text-red-700">
          SHUT UP
        </h1>

        <video
          autoPlay
          muted
          loop
          playsInline
          src="/glitchy.mp4"
          className="w-full object-cover h-[70vh] z-0"
        />
      </div>

      {/* KR$NA — rushes up on top of SHUT UP */}
      <motion.div
        ref={krsnaRef}
        style={{ y: krsnaY }}
        className="relative z-20 h-[110vh] w-full overflow-hidden bg-red-700 rounded-t-[60px] items-center flex flex-col -mt-32"
      >
        <img
          src="/texture/redpaper.jpg"
          alt=""
          className="object-cover h-full w-full z-0 absolute opacity-80"
        />

        <div className="w-full flex flex-col mt-12">
          <div className="krsna flex justify-center">
            <h1 className="text-[20vw] font-akira z-10 font-krsna tracking-[-40px] w-full flex justify-center text-center">
              KR$NA
            </h1>
          </div>

          <div className="footer w-full flex justify-center flex-row z-10 ">
            <div className="w-[80vw] flex justify-between items-center">
              <div className="links w-fit text-white/60 text-3xl font-akira font-bold leading-10 cursor-pointer">
                <h1 className="transition-colors duration-300 hover:text-transparent bg-gradient-to-b from-black to-zinc-500 bg-clip-text">
                  INSTAGRAM
                </h1>
                <h1 className="transition-colors duration-300 hover:text-transparent bg-gradient-to-b from-black to-zinc-500 bg-clip-text">
                  YOUTUBE
                </h1>
                <h1 className="transition-colors duration-300 hover:text-transparent bg-gradient-to-b from-black to-zinc-500 bg-clip-text">
                  FACEBOOK
                </h1>
                <h1 className="transition-colors duration-300 hover:text-transparent bg-gradient-to-b from-black to-zinc-500 bg-clip-text">
                  TWITTER
                </h1>
              </div>


<div className="gif bg-black h-50  w-90 overflow-hidden flex itemdcenter justify-center rounded -mr-10">

              <video
                autoPlay
                muted
                loop
                playsInline
                src="/gifs/footergif.mp4"
                 
                className="monkey w-90  rounded opacity-80 object-cover"
              />
</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Footer;