export default function Page5() {
  return (
    <main 
        className="
    relative
    min-h-[170vh]
    overflow-hidden
    bg-[#0a0a0a]
  "
  style={{
    backgroundImage: `
      radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
      radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.015) 50%, transparent 50%)
    `,
    backgroundSize: "4px 4px, 7px 7px, 3px 100%",
  }}
  >


         

      {/* First div */}
      <div className="
        absolute
        top-32 
        z-10
        w-[960px]
        h-[680px] 
        border border-white/10
        overflow-hidden
        p-6
      "
       style={{
    backgroundImage: "url('/concert/img1.png')",
      backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
     
     
    
  }}
  > 
  <span className="z-20 absolute text-white text-6xl font-akira -mt-9 text-white/20">MADE BY AYAAN $AIFI</span>

    <div className="card bg-black w-90 p-5 h-full z-40 absolute">

        <h1 className="text-white text-3xl font-bold leading-none font-akira">
            <span className="text-zinc-900">$$$$$$$$$$$</span> 
          <br />
          KR$NA
        </h1>

        <div className="mt-5 h-[290px]   overflow-hidden">
          <img src="/concert/img3.gif" alt="" className="-mt-0" />
        </div>

        <p className="mt-5 text-[10px] leading-tight text-white/60">
          Kr$na, also known as KRSNA, is one of the most respected 
          names in Indian hip-hop, known for his sharp lyricism, intricate 
          wordplay, and powerful delivery. Emerging from the underground 
          rap scene, he built a strong identity through technical writing, 
          hard-hitting bars, and fearless storytelling. His music often 
          reflects ambition, struggle, competition, and the realities of 
          his journey as an artist. Tracks such as “Vyanjan,” “Makasam,” 
          “Fall Off,” and “Hola Amigo” have helped establish his reputation 
          among rap audiences across India. 
          <br />
          <br />
          With a distinctive voice and an 
          uncompromising approach to lyricism, KRSNA continues to influence 
        the evolution of modern Indian hip-hop.
        </p>
    </div>
      </div>




      <img src="/icons/microphone.png" alt="" className="ml-[1200px] -rotate-32 opacity-30" />
      <img src="/icons/disc.png" alt="" className="-ml-[90px] mt-[600px] absolute opacity-20 animate-[spin_8s_linear_infinite]" />

      {/* Second div */}
      <div className="
        absolute
        top-[700px]
        left-[40%]
        z-20
        w-[960px] 
        border border-white/10
        p-6
      "
        style={{
    backgroundImage: "url('/concert/img2.webp')",
      backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
  >

       <div className="card bg-black w-90 p-5 h-full">

        <p className="text-white/50 text-xs">
          11.02.2023 &nbsp; 47X47
        </p>

        <h2 className="mt-3 text-white text-3xl font-bold leading-none">
        LYRICAL ASSASSIN
  <br />
  RAP VETERAN
  <br />
  RHYME KING
  <br />
  DESI GOAT
        </h2>

        <div className="mt-5 h-[290px]   overflow-hidden">
          <img src="/concert/img4.webp" alt="" className="-mt-0" />
        </div>

        </div>
      </div>

         


    </main>
  );
}