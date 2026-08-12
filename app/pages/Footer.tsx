"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Glitchyvideo = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // KR$NA text moves faster than actual scroll (parallax pop)
  const krsnaY = useTransform(scrollYProgress, [0, 1], [0, -180]);


  return (
    <div ref={containerRef} className="h-fit bg-[#e81800] "> 

      <div className="w-full bg-white  flex justify-center items-center select-none overflow-hidden">
        <h1

          className="font-akira text-[9vw] absolute z-10 tracking-tight w-full text-center text-red-700"
        >
          SHUT UP
        </h1>

        <video
          // style={{ scale: videoScale }}
          autoPlay
          muted
          loop
          playsInline
          src="/glitchy.mp4"
          className="w-full object-cover h-[70vh] z-0"
        />
      </div>

      <motion.div
        style={{ y: krsnaY }}
        className="relative h-full  w-full overflow-hidden bg-red-700 rounded-t-[60px]  ">
        {/* <div className="name w-full  flex justify-center overflow-hidden select-none  ">
          <h1 
            className="text-[20vw] font-akira absolute z-10 font-krsna tracking-[-40px] text-[#0d0d0d] mt-32  "
          >
            KR$NA
          </h1>
          <div className="footer bg-white w-full ">
            <div className="links text-black font-akira font-bold ">
              <h1>INSTAGRAM</h1>
              <h1>TWITTER</h1>
              <h1>FACEBOOK</h1>
              <h1>TOYTUBE</h1>
            </div>
          </div>
        </div> */}

        <img src="/texture/redpaper.jpg" alt="" className="object-cover w-full z-0 absolute opacity-80" />

        <div className="w-full  flex flex-col ">
          <div className="krsna flex justify-center mt-12">
            <h1
              className="text-[20vw] font-akira z-10 font-krsna tracking-[-40px] text-[#0d0d0d] mt-32  "
            >
              KR$NA
            </h1>
          </div>
 

          <div className="footer   w-full flex justify-center flex-row z-10  ">

            <div className="w-[80vw]  flex justify-between items-center ">

              <div className="links  w-fit text-white/90 text-4xl font-akira font-bold  leading-14  cursor-pointer">
                <h1 className="transition-colors duration-300 hover:text-black">
                  INSTAGRAM
                </h1>
                <h1 className="transition-colors duration-300 hover:text-black">
                  YOUTUBE
                </h1>
                <h1 className="transition-colors duration-300 hover:text-black">
                  FACEBOOK
                </h1>
                <h1 className="transition-colors duration-300 hover:text-black">
                  TWITTER
                </h1>
                
              </div>

              <img src="/gifs/monkey.gif" alt="" className="monkey w-60 rounded opacity-80 " />
            </div>
          </div>

        </div>
      </motion.div>

    </div>
  );
};

export default Glitchyvideo;