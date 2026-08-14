// "use client";
// import React, { useEffect, type ReactNode } from "react";
// import Lenis from "lenis";

// interface SmoothScrollProps {
//   children: ReactNode;
// }

// const SmoothScroll = ({ children }: SmoothScrollProps) => {
//   useEffect(() => {
//     const lenis = new Lenis({
//       duration: 0.9,        // lower = faster scroll feel (default ~1.2)
//       wheelMultiplier: 1.3, // >1 = scroll moves further per wheel tick
//       touchMultiplier: 1.3,
//       smoothWheel: true,
//     });

//     let rafId: number;
//     function raf(time: number) {
//       lenis.raf(time);
//       rafId = requestAnimationFrame(raf);
//     }
//     rafId = requestAnimationFrame(raf);

//     return () => {
//       cancelAnimationFrame(rafId);
//       lenis.destroy();
//     };
//   }, []);

//   return <>{children}</>;
// };

// export default SmoothScroll;