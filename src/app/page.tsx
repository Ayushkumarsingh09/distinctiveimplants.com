import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import TransformationsSection from "@/components/home/TransformationsSection";
import DoctorSpotlight from "@/components/home/DoctorSpotlight";
import WhyDistinctive from "@/components/home/WhyDistinctive";
import ImplantJourney from "@/components/home/ImplantJourney";
import SolutionsGrid from "@/components/home/SolutionsGrid";
import SedationComfort from "@/components/home/SedationComfort";
import AestheticsWellness from "@/components/home/AestheticsWellness";
import TeamSection from "@/components/home/TeamSection";
import FinancingSection from "@/components/home/FinancingSection";
import PatientStories from "@/components/home/PatientStories";
import OfficeGallery from "@/components/home/OfficeGallery";
import NewPatientJourney from "@/components/home/NewPatientJourney";
import ContactSection from "@/components/home/ContactSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <TransformationsSection />
      <DoctorSpotlight />
      <WhyDistinctive />
      <ImplantJourney />
      <SolutionsGrid />
      <SedationComfort />
      <AestheticsWellness />
      <TeamSection />
      <FinancingSection />
      <PatientStories />
      <OfficeGallery />
      <NewPatientJourney />
      <ContactSection />
      <FinalCTA />
      <div className="h-16 lg:hidden" />
    </>
  );
}
