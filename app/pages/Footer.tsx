 
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Footer = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const krsnaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: krsnaProgress } = useScroll({
    target: krsnaRef,
    offset: ["start end", "start start"],
  });

  const krsnaY = useTransform(krsnaProgress, [0, 1], [400, 0]);

  return (
    <div ref={containerRef} className="h-fit relative">
      {/* SHUT UP */}
      <div className="w-full bg-white flex justify-center items-center select-none overflow-hidden relative z-0">
        <h1 className="font-akira text-[9vw] absolute z-10 tracking-tight w-full text-center text-red-700">
          SHUT UP
        </h1>

        <video
          autoPlay
          muted
          loop
          playsInline
          src="/glitchy.mp4"
          className="w-full object-cover h-[70vh] z-0"
        />
      </div>

      {/* KR$NA */}
      <motion.div
        ref={krsnaRef}
        style={{ y: krsnaY }}
        className="relative z-20 h-fit min-h-[110vh] w-full overflow-hidden bg-red-700 rounded-t-[60px] items-center flex flex-col -mt-32"
      >
        {/* Background texture */}
        <img
          src="/texture/redpaper.jpg"
          alt=""
          className="object-cover h-full w-full z-0 absolute opacity-80"
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 z-[1] opacity-20 pointer-events-none [background-image:linear-gradient(rgba(0,0,0,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.4)_1px,transparent_1px)] [background-size:60px_60px]" />

        <div className="w-full  flex flex-col mt-12 relative z-10">
          {/* KR$NA TITLE */}
          <div className="krsna flex justify-center">
            <h1 className="text-[20vw] font-akira z-10 font-krsna tracking-[-40px] w-full flex justify-center text-center text-black">
              KR$NA
            </h1>
          </div>

          {/* FOOTER CONTENT */}
          <div className="footer w-full flex flex-col z-10 mt-8  pb-10 gap-16">
            {/* Marquee */}
            <div className="w-full border-y-2 border-black/80 py-3 overflow-hidden bg-black rotate-[-1deg] scale-[1.03]">
              <div className="flex whitespace-nowrap animate-marquee">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="font-akira text-white text-2xl md:text-4xl mx-6 flex items-center gap-6"
                  >
                    KR$NA{" "}
                    <span className="text-red-600">•</span> BOOK NOW{" "}
                    <span className="text-red-600">•</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Main content */}
            <div className="w-full flex flex-col md:flex-row justify-between gap-12 md:gap-6 px-6 md:px-16">
              {/* CTA */}
              <div className="flex-1">
                <p className="uppercase text-black/70 tracking-[0.3em] text-xs md:text-sm mb-3 font-semibold">
                  Got a project? Let's make noise.
                </p>

                <a
                  href="mailto:booking@krsna.com"
                  className="group inline-block font-akira text-[9vw] md:text-[4.5vw] leading-[0.9] text-black hover:text-white transition-colors duration-300"
                >
                  LET&apos;S
                  <br />
                  TALK
                  <span className="text-white group-hover:text-black transition-colors duration-300">
                    .
                  </span>
                </a>
              </div>

              {/* Link columns */}
              <div className="flex flex-row gap-12 md:gap-20 flex-wrap">
                {/* Socials */}
                <div className="flex flex-col gap-3">
                  <span className="text-black font-bold uppercase tracking-widest text-xs mb-2 border-b-2 border-black w-fit pb-1">
                    Socials
                  </span>

                  {["Instagram", "YouTube", "Spotify", "X / Twitter"].map(
                    (link) => (
                      <a
                        key={link}
                        href="#"
                        className="text-black/80 hover:text-white font-medium text-lg transition-colors duration-200 relative w-fit"
                      >
                        {link}
                      </a>
                    )
                  )}
                </div>

                {/* Business */}
                <div className="flex flex-col gap-3">
                  <span className="text-black font-bold uppercase tracking-widest text-xs mb-2 border-b-2 border-black w-fit pb-1">
                    Business
                  </span>

                  <a
                    href="mailto:booking@krsna.com"
                    className="text-black/80 hover:text-white font-medium text-lg transition-colors duration-200 w-fit"
                  >
                    booking@krsna.com
                  </a>

                  <a
                    href="#"
                    className="text-black/80 hover:text-white font-medium text-lg transition-colors duration-200 w-fit"
                  >
                    Management
                  </a>

                  <a
                    href="#"
                    className="text-black/80 hover:text-white font-medium text-lg transition-colors duration-200 w-fit"
                  >
                    Press Kit
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Availability + bottom bar */}
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-6  pt-2 border-t-2 border-black/80 px-6 md:px-16">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-black" />
              </span>

              <span className="text-black font-semibold uppercase tracking-wider text-sm">
                Open for collabs — 2026 slots filling up
              </span>
            </div>

            <div className="flex items-center gap-6 text-black/70 text-sm font-medium">
              <span>
                © {new Date().getFullYear()} KR$NA. All rights reserved.
              </span>

              <a
                href="#"
                className="hover:text-white transition-colors"
              >
                Privacy
              </a>

              <a
                href="#"
                className="hover:text-white transition-colors"
              >
                Credits
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Footer;
 
 