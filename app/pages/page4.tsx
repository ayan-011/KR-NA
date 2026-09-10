import React from "react"; 

interface Section {
  title: string;
  description: string[];
  image: string;
  line: string;
  backgroundImage: string;
}

const sections: Section[] = [
  {
    title: "LEGACY",
    description: [
      "When the titans of the game unite, the mission is clear; find the artist who will define the next decade of Indian Hip-Hop. Not a polished studio setup. Not a conventional talent hunt. The Legacy is a live, raw, community-powered proving ground, built for the culture, judged by the culture.",
    ],
    image: "/legacy/krsnaxraftar.jpg",
    line: " ",
    backgroundImage: "/legacy/legacy.webp",
  },
];

const Page4: React.FC = () => {
  return (
    <div className="bg-black  ">
      
        <img src="/legacy/legacybg.webp" alt="" className="absolute   z-0  w-full opacity-40" />
 <div className="left-0 font-   mb-3 relative px-2 py-5 text-lg font-semibold text-zinc-500 underline md:px-5 lg:px-28  ">
        SHOW
      </div>
      <div className="flex w-full flex-col items-center justify-between gap-20 bg-black   ">

        {sections.map((section, index) => {
          const isReversed = index % 2 !== 0; // reverse layout for even sections
          return (
            <React.Fragment key={index}>
              <div
                className={`flex flex-col justify-center gap-4 bg-red-9 p-2 md:flex-row md:items-center md:gap-7 md:p-4 lg:items-center lg:gap-32 lg:px-28 z-999 ${
                  isReversed ? "md:flex-row-reverse" : ""
                }`}
              >

                {/* Text Section */}
                <div className="flex-1 bg-green- -mt-6">
                   
                   

                  <h2 className="mb-2 text-4xl font-semibold  text-white md:mb-4 md:text-2xl md:font-bold lg:mb-4 lg:text-8xl  font-akira ">
                    {section.title}
                  </h2>
                  <div className="space-y-2  text-base tracking-tight text-gray-600 md:tracking-normal lg:text-lg font-cabinet font-extralight">
                    {section.description.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>

                {/* Image Section */}
                <div className="flex flex-1 justify-end">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="pointer-events-none select-none rounded"
                  />
                </div>
              </div>

              <div
                className="relative flex h-[30vh] w-full items-center justify-center text-4xl font-bold text-white md:h-[20vh] lg:h-[68vh]"
                style={{
                  backgroundImage: `url(${section.backgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundAttachment: "fixed",
                }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 "></div>

                {/* Content */}
                <div className="relative z-10 flex gap-2   text-[3vw] font-akira tracking-tighter">BE A PART OF THE <h1 className="text-red-600 ml-3  ">LEGACY</h1></div>
              </div>
            </React.Fragment>
          );
        })}

       
      </div>
    </div>
  );
};

export default Page4;
