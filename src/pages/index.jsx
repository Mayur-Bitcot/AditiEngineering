

'use client';

import AboutSection from "@/Components/AboutSection";
import BannerSection from "@/Components/BannerSection";
import OurFeatureSection from "@/Components/ourFeatureSection";
import WhyChooseSection from "@/Components/whyChooseSection";
import ServiceSection from "@/Components/serviceSection";
import ContactFormSection from "@/Components/contactFormSection";
import OurTeamSection from "@/Components/ourTeamSection";
import TestimonialSection from "@/Components/testimonialSection";
import NewsletterSection from "@/Components/newsLetterSection";



export default function HomePage() {

  return (
    <>
      <BannerSection />
      
      {/* <AboutSection /> */}
      <AboutSection /> 
      
      {/* ourFeature  */}
      <OurFeatureSection />  

      {/* <WhyChoose /> */}
      <WhyChooseSection /> 

      {/* serviceSection */}
      <ServiceSection /> 

      {/* contactFormSection */}
      <ContactFormSection />

      {/* ourTeamSection */}
      <OurTeamSection />

      {/* testimonialSection */}
      <TestimonialSection /> 

      {/* newsLetterSection */}
      <NewsletterSection/>

    </>
  );
}
