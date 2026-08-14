"use client";
import React, { useRef } from "react"; 

const Glitchyvideo = () => {
  const containerRef = useRef<HTMLDivElement>(null);
 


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

      <div
        
        className="relative h-[120vh]  w-full overflow-hidden bg-red-700 rounded-t-[60px]  mt-[-50px]   items-center flex flex-col ">
         

        <img src="/texture/redpaper.jpg" alt="" className="object-cover w-full z-0 absolute opacity-80" />

        <div className="w-full  flex flex-col mt-26 ">
          <div className="krsna flex justify-center  ">
            <h1
              className="text-[20vw] font-akira z-10 font-krsna tracking-[-40px] w-full flex justify-center  text-center    
               "
            >
              KR$NA
            </h1>
          </div>
 

          <div className="footer   w-full flex justify-center flex-row z-10  ">

            <div className="w-[80vw]  flex justify-between items-center ">

              <div className="links  w-fit text-white/60 text-4xl font-akira font-bold  leading-14  cursor-pointer">
                <h1 className="transition-colors duration-300 
                hover:text-transparent bg-gradient-to-b from-black to-zinc-500  bg-clip-text
                
               ">
                  INSTAGRAM
                </h1>
                <h1 className="transition-colors duration-300 
                hover:text-transparent bg-gradient-to-b from-black to-zinc-500  bg-clip-text">
                  YOUTUBE
                </h1>
                <h1 className="transition-colors duration-300 
                hover:text-transparent bg-gradient-to-b from-black to-zinc-500  bg-clip-text">
                  FACEBOOK
                </h1>
                <h1 className="transition-colors duration-300 
                hover:text-transparent bg-gradient-to-b from-black to-zinc-500  bg-clip-text">
                  TWITTER
                </h1>
                
              </div>

              <img src="/gifs/monkey.gif" alt="" className="monkey w-60 rounded opacity-80 " />
            </div>
          </div>

        </div> 
      </div>


    </div>
  );
};

export default Glitchyvideo;