 'use client'
import Glitchyvideo from "./pages/Footer";
import Hero from "./pages/Hero";
import HorizontalScroll from "./pages/HorizontalScroll"; 
import Page2 from "./pages/page2";
import Page4 from "./pages/page4"; 

 

export default function Home() {
  return (
    <main className=" bg-black select-none pointer-events ">
      <Hero />

      {/*
        Pulled up so its top edge sits exactly where the pin buffer begins.
        This is what makes it visible *through the widening gap* during
        the split, instead of only appearing after the hero fully unpins.
        The -150vh must match SPLIT_BUFFER_VH in HeroSplit.tsx.
      */}
       
         <Page2/>
         <HorizontalScroll/>
         <Page4/>
         <Glitchyvideo/>
         {/* <Page5/> */}
      
    </main>
  );
}