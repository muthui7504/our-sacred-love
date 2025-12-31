import Navigation from "@/components/Navigation";
import HeroSection from "@/components/sections/HeroSection";
import OurStorySection from "@/components/sections/OurStorySection";
import MemoriesSection from "@/components/sections/MemoriesSection";
import LoveAboutYouSection from "@/components/sections/LoveAboutYouSection";
import FaithSection from "@/components/sections/FaithSection";
import FutureSection from "@/components/sections/FutureSection";
import ClosingNoteSection from "@/components/sections/ClosingNoteSection";

const Index = () => {
  return (
    <main className="relative">
      <Navigation />
      
      <div id="hero">
        <HeroSection />
      </div>
      
      <div id="story">
        <OurStorySection />
      </div>
      
      <div id="memories">
        <MemoriesSection />
      </div>
      
      <div id="love">
        <LoveAboutYouSection />
      </div>
      
      <div id="faith">
        <FaithSection />
      </div>
      
      <div id="future">
        <FutureSection />
      </div>
      
      <div id="note">
        <ClosingNoteSection />
      </div>
    </main>
  );
};

export default Index;
