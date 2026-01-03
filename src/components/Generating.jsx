import { loading } from "../assets";

const Generating = ({ className }) => {
  return (
    <div
      className={`flex items-center gap-4 h-[3.5rem] px-6 bg-neutral-800/80 rounded-[1.7rem] ${
        className || ""
      } text-base`}
    >   <div className="relative flex ml-5 w-6 h-6 rounded-full animate-spin 
                  bg-[conic-gradient(from_0deg,_#ff007a,_#7c00f8,_#ff007a)] 
                  shadow-[0_0_6px_#7c00f8] 
                  before:content-[''] before:absolute before:inset-[3px] 
                  before:bg-neutral-800/80 before:rounded-full">
  </div>
      AI is generating
    </div>
    
  );
};

export default Generating;
