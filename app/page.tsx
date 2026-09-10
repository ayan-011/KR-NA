 'use client'
import Footer from "./pages/Footer"; 
import Hero from "./pages/Hero";
import HorizontalScroll from "./pages/HorizontalScroll"; 
import Page2 from "./pages/page2";
import Page4 from "./pages/page4"; 
import Page5 from "./pages/page5";
import Page6 from "./pages/page6"; 

 

export default function Home() {
  return (
    <main className=" bg-black select-none ">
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
         <Page5/>
         <Page6/> 
        <Footer/>
      
    </main>
  );
}