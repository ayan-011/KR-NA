import React from "react";

interface EventRow {
  date: string;
  title: string;
  label: string;
}

const events: EventRow[] = [
  { date: "2019 07 19", title: "Vyanjan", label: "Single" },
  { date: "2019 11 29", title: "Say My Name", label: "Single" },
  { date: "2020 06 12", title: "Makasam", label: "Diss Track" },
  { date: "2020 08 14", title: "Lil Bunty", label: "Single" },
  { date: "2021 03 19", title: "Roll Up (feat. Badshah)", label: "Collaboration" },
  { date: "2021 09 10", title: "Living Legend", label: "Album Track" },
  { date: "2022 06 09", title: "Machayenge 4", label: "Diss Track" },
  { date: "2022 07 08", title: "Forever", label: "Single" },
  { date: "2022 09 09", title: "No Cap", label: "EP Track" },
  { date: "2023 03 24", title: "Kaha Tak", label: "Single" },
  { date: "2023 10 27", title: "Prarthana (feat. Bharg)", label: "Single" },
  { date: "2024 04 05", title: "Hola Amigo (feat. Seedhe Maut)", label: "Collaboration" },
  { date: "2024 09 20", title: "Joota Japani", label: "Single" },
  { date: "2024 12 06", title: "Yours Truly", label: "Album" },
];

export default function Page5() {
  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center px-6 py-16 overflow-hidden relative">

        {/* Thorny image */}
         <img src="/steel.webp" alt="" className='w-[100vw] bottom-0  opacity- absolute z-0 ml-32' /> 

      <div className="w-full max-w-6xl  z-10 ">
        <div className="heading text-white/70  py-9 font-krsna ">
            <h1>SONGS</h1>
        </div>
        {events.map((event, i) => (
          <div
            key={i}
            className="group grid grid-cols-[110px_1fr] sm:grid-cols-[130px_1fr] items-baseline gap-x-32 py-4 px-3 -mx-3 border-t border-white/10 last:border-b transition-all duration-300 ease-out hover:bg-white/5 hover:px-5 hover:border-white/30 "
          >
            <span className="text-white/40 text-xs sm:text-sm tracking-widest font-mono transition-colors duration-300 group-hover:text-white/70">
              {event.date}
            </span>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="italic text-white/70 text-base sm:text-lg font-serif tracking-wide transition-colors duration-300 group-hover:text-white">
                {event.title}
              </span>
              <span className="text-white/90 text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase transition-colors duration-300 group-hover:text-white">
                {event.label}
              </span>
            </div>
          </div>
        ))}
      </div>
     
    </div>
  );
}