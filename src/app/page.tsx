import { HeroSection } from "@/components/HeroSection";
import { AboutHospitalSection } from "@/components/AboutHospitalSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";
import { OurServiceSection } from "@/components/OurServiceSection";
import { FacilitySection } from "@/components/FacilitySection";
import { HappyDeliverySection } from "@/components/HappyDeliverySection";
import { VideoGallerySection } from "@/components/VideoGallerySection";
import { FooterSection } from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="relative">
      <div className="sticky top-0 h-screen w-full z-0 bg-black">
        <HeroSection />
      </div>
      <div className="relative z-10 -mt-[100vh]">
        <AboutHospitalSection />
      </div>
      <div className="relative z-20 -mt-[100vh]">
        <ServicesSection />
      </div>
      <div className="relative z-30">
        <TeamSection />
      </div>
      <div className="relative z-40">
        <OurServiceSection />
      </div>
      {/* Making Facility Section sticky so Happy Delivery slides over it */}
      <div className="sticky top-0 h-screen overflow-hidden z-40 bg-[#FAFAFC]">
        <FacilitySection />
      </div>
      <div className="relative z-50">
        <HappyDeliverySection />
        <VideoGallerySection />
        <FooterSection />
      </div>
    </div>
  );
}
