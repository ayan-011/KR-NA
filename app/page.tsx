 
import Hero from "./pages/Hero";
import Page1 from "./pages/page1";
import Page2 from "./pages/page2";

 

export default function Home() {
  return (
    <main className=" ">
      <Hero />

      {/*
        Pulled up so its top edge sits exactly where the pin buffer begins.
        This is what makes it visible *through the widening gap* during
        the split, instead of only appearing after the hero fully unpins.
        The -150vh must match SPLIT_BUFFER_VH in HeroSplit.tsx.
      */}
       
         <Page2/>
         {/* <Page2/> */}
      
    </main>
  );
}