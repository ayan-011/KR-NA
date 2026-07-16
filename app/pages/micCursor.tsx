// import React, { useRef, useState } from "react";

// const Page5 = () => {
//   const cursorRef = useRef<HTMLDivElement>(null);
//   const [isInside, setIsInside] = useState(false);

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     const cursor = cursorRef.current;
//     if (!cursor) return;

//     const rect = e.currentTarget.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     cursor.style.transform = `translate(${x}px, ${y}px)`;
//   };

//   return (
//     <div
//       className="relative h-[130vh] w-full cursor-none overflow-hidden bg-red- "
//       onMouseMove={handleMouseMove}
//       onMouseEnter={() => setIsInside(true)}
//       onMouseLeave={() => setIsInside(false)}
//     >

//       <img src="/krsnafooter1.png" alt="" className="w-full opacity-40 z-99" />

//       <div className="name w-full  flex justify-center overflow-hidden ">
//          <h1 className="text-[20vw] absolute  z-10 font-krsna tracking-[-40px] text-[#0d0d0d] -mt-12">KR$NA</h1>
//       <img src="/goatfooter.jpg" alt="" className="  w-[40vw] ml-[-160vh] -mt-36 opacity-10  z-0" />
//       </div>


//       {/* Custom mic cursor — only visible while inside this section */}
//       {isInside && (
//         <div
//           ref={cursorRef}
//           className="pointer-events-none absolute left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 "
//           style={{ willChange: "transform" }}
//         >
//           <img
//             src="/icons/mic.png"
//             alt=""
//             width={24}
//             height={24}
//             draggable={false}
//           />
//         </div>
//       )}


      
//     </div>
//   );
// };

// export default Page5;