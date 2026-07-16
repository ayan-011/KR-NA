import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    no: "01",
    year: "2023",
    ytviews: "90M views on youtube",
    image: "/thumbnails/iguess.png",
    name: "I GUESS",
    spotifyicon: "/icons/spotify.png",
    yotubeicon: "/icons/youtube.png",
  },
  {
    no: "02",
    year: "2024",
    ytviews: "47M views on youtube",
    image: "/thumbnails/jootajapani.png",
    name: "JOOTA JAPANI",
    spotifyicon: "/icons/spotify.png",
    yotubeicon: "/icons/youtube.png",
  },
  {
    no: "03",
    year: "2026",
    ytviews: "45M views on youtube",
    image: "/thumbnails/boomshaka.png",
    name: "BOOK SHAKA",
    spotifyicon: "/icons/spotify.png",
    yotubeicon: "/icons/youtube.png",
  },
  {
    no: "04",
    year: "2024",
    ytviews: "35M views on youtube",
    image: "/thumbnails/holaamigo.png",
    name: "HOLA AMIGO",
    spotifyicon: "/icons/spotify.png",
    yotubeicon: "/icons/youtube.png",
  },
  {
    no: "05",
    year: "2025",
    ytviews: "21M views on youtube",
    image: "/thumbnails/knock.png",
    name: "KNOCK KNOCK",
    spotifyicon: "/icons/spotify.png",
    yotubeicon:" /icons/youtube.png"
  },
  
    
     
];

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getDistance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => tween.kill();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="features" className="relative h-screen overflow-hidden bg- bg-red-">
      <div className="pointer-events-none absolute inset-0 " />



      <img src="/dollarimg1.jpg" alt="" className="relative object-cover w-full  z-0 opacity-50 blur-sm" />

      <div className="absolute left-0 right-0 top-0 z-10 flex items-end justify-between px-5 pt-28 md:px-12">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-mint text-white">POPULAR</p>
        </div>
      </div>
                    

      <div ref={trackRef} className="absolute left-0 top-0 flex h-full items-center gap-6 pl-5 pr-[20vw] pt-40 md:gap-10 md:pl-12  text-white">
        {panels.map((p) => {
          return (
            <article
              key={p.no}
              className="relative flex h-[62vh] w-[78vw] shrink-0 flex-col   overflow-hidden   md:h-[64vh] md:w-[32vw] bg-black/40 backdrop-blur-xl shadow-2xl"
            >


              

              <img src={p.image} alt="" className="w-full object-cover hover:opacity-90 transition-all hover:transform-1 h-" />

              {/* content */}
              <div className="flex flex-row  p-5">
                 
                 <div className="bg-red-  flex flex-col w-full gap-12 ">
                     <div className="leading-">
                         <h1 className="font-bold font-mono text-[25px]">{p.name}</h1>
                         <p className="text-zinc-200 text-[12px] ">{p.ytviews}</p>

                     </div>
                     <div className="flex items-baseline  w-fit">
  <h1 className="font-mono text-[25px] font-bold">{p.no} </h1>
  <h1 className="text-[12px] text-zinc-200 flex items-baseline text-zinc-400"><p className="font-mono text-[25px] text-white font-extralight text-zinc-400">/</p>{p.year}</h1>
</div>
                 </div>
                 <div className="bg-blue- flex gap-2 h-fit">
                  <a href="">
                    <img src={p.spotifyicon} alt="" className="w-8" />
                  </a>
                  <a href="">
                    <img src={p.yotubeicon} alt=""  className="w-8"/>
                  </a>
                 </div>

              </div>


            </article>
          );
        })}

        <div className="flex h-[60vh] w-[60vw] shrink-0 items-center justify-center rounded-3xl border border-dashed border-mint/40 text-center md:w-[30vw] backdrop-blur-xl">
          <div>
            <p className="font-display text-3xl md:text-5xl">Ready?</p>
            <a href="#pricing" className="mt-4 inline-block rounded-full bg-mint px-6 py-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground">
              
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}