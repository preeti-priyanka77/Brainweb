import { benefits } from "../constants";
import Heading from "./Heading";
import Section from "./Section";
import Arrow from "../assets/svg/Arrow";
import { GradientLight } from "./design/Benefits";
import ClipPath from "../assets/svg/ClipPath";

const Benefits = () => {
  return (
    <Section  className=" flex justify-center lg:ml-[2.5rem] xs:mr-[1rem]" id="features">
      <div className="container relative z-2">
        <Heading
          className="ml-6 md:max-w-md lg:max-w-2xl text-3xl"
          title="Chat Smarter, Not Harder with Brainwave"
        />

        <div className="flex flex-wrap gap-10 mb-10 ml-2 mr-2">
          {benefits.map((item) => (
            <div
              className="block relative p-0.5 bg-no-repeat bg-[length:100%_100%] md:max-w-[24rem]"
              style={{
                backgroundImage: `url(${item.backgroundUrl})`,
              }}
              key={item.id}
            >
              <div className="relative z-2 flex flex-col min-h-[22rem] p-[2.4rem] pointer-events-none ">
                <h5 className="h5 mb-5">{item.title}</h5>
                <p className="text-base leading-relaxed mb-6 text-neutral-300">{item.text}</p>
                <div className="flex items-center mt-auto">
                  <img
                    src={item.iconUrl}
                    width={48}
                    height={48}
                    alt={item.title}
                  />
                  <p className="ml-auto font-code text-xs font-bold text-neutral-100 uppercase  tracking-wider">
                    Explore more
                  </p>
                  <Arrow/>
                </div>
              </div>

              {/* {item.light && <GradientLight/>} */}
              <GradientLight/>

              <div
               className="pointer-events-none right-0 bottom-0  absolute inset-0.5 bg-neutral-800  "
                style={{ clipPath: "url(#benefits)", 
                   background: "radial-gradient(circle at 100% 100%, #28206C , #28206C 0%, transparent 100%)",
                  opacity: 0.8,
                  borderBottomRightRadius: "inherit",
                        
                }}
              >
                <div className="absolute inset-0 opacity-0 transition-opacity hover:opacity-10">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      width={380}
                      height={362}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              <ClipPath />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Benefits;
