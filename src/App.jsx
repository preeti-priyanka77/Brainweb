
import ButtonGradient from "./assets/svg/ButtonGradient";
import Benefits from "./components/Benefits";
import Button from "./components/button";
import Collaboration from "./components/Collaboration";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";
import Pricing from "./components/Pricing";
import Services from "./components/Services";
const App =() => {
 
  return (
    <>
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden justify-center ">
      <Header/>
      <Hero/>
      <Benefits/>
      <Collaboration/>
      <Services/>
      <Pricing/>
      <Roadmap/>
      <Footer/>
    </div>
    <ButtonGradient/>
    
    
     
    
    </>
  );
}

export default App;

