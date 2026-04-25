import React from "react";

import HeroSection from "@/components/landing/HeroSection";
import EventHighlightsSection from "@/components/landing/EventHighlightsSection";
import PainPointsSection from "@/components/landing/PainPointsSection";
import NEBOSHFocusSection from "@/components/landing/NEBOSHFocusSection";
import SolutionsSection from "@/components/landing/SolutionsSection";
import AssessmentSection from "@/components/landing/AssessmentSection";
import IndustrySection from "@/components/landing/IndustrySection";
import SocialProofSection from "@/components/landing/SocialProofSection";
import CertificationBundleSection from "@/components/landing/CertificationBundleSection";
import ProcessSection from "@/components/landing/ProcessSection";
import UrgencySection from "@/components/landing/UrgencySection";
import ContactFormSection from "@/components/landing/ContactFormSection";
import Footer from "@/components/landing/Footer";


export default function Landing() {
    return (
        <div className="min-h-screen bg-white font-poppins">

            <HeroSection />
            <EventHighlightsSection />
            <PainPointsSection />
            <NEBOSHFocusSection />
            <SolutionsSection />
            <AssessmentSection />
            <IndustrySection />
            <SocialProofSection />
            <CertificationBundleSection />
            <ProcessSection />
            <UrgencySection />
            <ContactFormSection />
            <Footer />

        </div>
    );
}