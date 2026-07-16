import React from "react";

const Glitchyvideo = () => {
  return (
    <>
    <div className=" w-full h-[70vh] flex justify-center items-center select-none">

        <h1 className="font-font1 text-9xl absolute z-10 text-white tracking-tight  backdrop-blur-sm p-9 w-full text-center ">SHUT UP</h1>

      <video
        autoPlay
        muted
        loop
        playsInline
        src="/glitchy.mp4"
        className="w-full object-cover h-[70vh] opacity-50 z-0"
      ></video>
    </div>

     <div
      className="relative h-[130vh] w-full   overflow-hidden bg-red- "
       
    >
       

      <img src="/krsnafooter1.png" alt="" className="w-full opacity-40 z-99 select-none pointer-events-none" />

      <div className="name w-full  flex justify-center overflow-hidden select-none pointer-events-none">
         <h1 className="text-[20vw] absolute  z-10 font-krsna tracking-[-40px] text-[#0d0d0d] -mt-12">KRSNA</h1>
      <img src="/goatfooter.jpg" alt="" className="  w-[40vw] ml-[-160vh] -mt-36 opacity-9  z-0" />
      </div>


      {/* Custom mic cursor — only visible while inside this section */}
       
        <div
           
          className="pointer-events-none absolute left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 "
          
        >
          <img
            src="/icons/mic.png"
            alt=""
            width={24}
            height={24}
            draggable={false}
          />
        </div>
     


      
    </div>

   </>  
  );
};

export default Glitchyvideo;
