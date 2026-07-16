import React from "react";

interface Section {
  
  video: string;
  line: string;
  Backgroundvideo: string;
  BackgroundImage: string;
}

const sections: Section[] = [
  {
     
    video: "/video.mp4",
    line: " ",
    Backgroundvideo: "/video.mp4",
    BackgroundImage: "/page1.png",
  },
];

const Page4: React.FC = () => {
  return (
    <div className="bg-black">
      <div className="work mb-3 bg-black px-2 py-5 text-lg font-semibold text-zinc-500 underline md:px-5 lg:px-28">
        Customs
      </div>

      <div className="flex w-full flex-col items-center justify-between gap-20 bg-black py-12">
        {sections.map((section, index) => {
          const isReversed = index % 2 !== 0;

          return (
            <React.Fragment key={index}>
              <div
                className={`flex flex-col justify-center gap-4 bg-red-9 p-2 md:flex-row md:items-center md:gap-7 md:p-4 lg:items-center lg:gap-32 lg:px-28 ${
                  isReversed ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Text Section */}
                <div className="flex-1 bg-green-9">
                  <h2 className="mb-2 text-xl font-semibold text-white md:mb-4 md:text-2xl md:font-bold lg:mb-4 lg:text-3xl">
                    <h1>helo</h1>
                  </h2>

                  <div className="space-y-2 text-base tracking-tight text-gray-600 md:tracking-normal lg:text-lg">
                     
                  </div>
                </div>

                {/* Image Section */}
                <div className="flex flex-1 justify-end">
                  <img
                    src="/page1.png"
                    className="pointer-events-none select-none rounded"
                  />
                </div>
              </div>

              <div
                className="flex h-[30vh] w-full items-center justify-center object-cover text-4xl font-bold text-white opacity-30 md:h-[20vh] lg:h-[60vh] overflow-hidden"
                style={{
                  // backgroundImage: `url(${section.BackgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundAttachment: "fixed",
                }}
              >
       
                  <video
    src={section.Backgroundvideo}
    autoPlay
    muted
    loop
    playsInline
    className=" w-full object-cover "
  />
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Page4;