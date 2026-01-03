import { brainwaveSymbol, check } from "../assets";
import { collabApps, collabContent, collabText } from "../constants";
import Button from "./button";
import Section from "./Section";
import { LeftCurve, RightCurve } from "./design/Collaboration";
import { figma } from "../assets";


const Collaboration = () => {
  return (
    <Section crosses >
      <div className="container sm:justify-center sm:ml-9 ml-6  lg:flex  lg:align-middle">
        <div className="max-w-[25rem]">
          <h2 className="h2 mb-4 md:mb-8 text-3xl ">
            AI Chat App for seamless collaboration
          </h2>

          <ul className="max-w-[22rem] mb-10 md:mb-14">
            {collabContent.map((item) => (
              <li className="mb-3 py-3" key={item.id}>
                <div className="flex items-center">
                  <img src={check} width={24} height={24} alt="check" />
                  <h6 className=" text-base leading-relaxed ml-5">{item.title}</h6>
                </div>
                {item.text && (
                  <p className="text-base leading-relaxed mt-3 text-neutral-400">{item.text}</p>
                )}
              </li>
            ))}
          </ul>

          <Button className={`top-[-1.4rem] ml-9`}>Try it now</Button>
        </div>

        <div className="lg:ml-auto xl:w-[38rem] mt-4">
          <p className="body-2 mb-8 text-neutral-400 md:mb-16 lg:mb-32 lg:w-[22rem] lg:mx-auto">
            {collabText}
          </p>

          <div className="relative left-1/2 flex w-[22rem] sm:top-[-3rem] aspect-square border border-neutral-600 rounded-full -translate-x-1/2 scale:75 md:scale-100">
            <div className="flex w-60 aspect-square m-auto border border-neutral-600 rounded-full"  style={{
               background: "conic-gradient(from 180deg at 50% 50%, #a78bfa, #f472b6, #38bdf8, #a78bfa)"
               }}>
               <div className="w-[6rem] aspect-square m-auto p-[0.2rem] rounded-full ">
                <div className="flex items-center justify-center w-full h-full bg-neutral-800 rounded-full">
                  <img
                    src={brainwaveSymbol}
                    width={48}
                    height={48}
                    alt="brainwave"
                  />
                </div>
              </div>
            </div>
                <ul>
              {collabApps.map((app, index) => (
                <li
                  key={app.id}
                  className={`absolute top-0 left-1/2 h-1/2 -ml-[1.6rem] origin-bottom rotate-${
                    index * 45
                  }`}
                >
                  <div
                    className={`relative -top-[1.6rem] flex w-[3.2rem] h-[3.2rem] bg-neutral-700 border border-transparent rounded-xl -rotate-${
                      index * 45
                    }`}
                  >
                    <img
                      className="m-auto"
                      width={app.width}
                      height={app.height}
                      alt={app.title}
                      src={app.icon}
                    />
                  </div>
                </li>
              ))}
            </ul>
           

            <LeftCurve />
            <RightCurve />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Collaboration;
