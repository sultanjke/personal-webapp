import AboutMe from '@/components/home-page-sections/AboutMe';
import Certifications from '@/components/home-page-sections/Certifications';
// import Achievements from '@/components/home-page-sections/Achievements'; // hidden for now
import ContactMe from '@/components/home-page-sections/ContactMe';
import Experiences from '@/components/home-page-sections/Experiences';
import Hero from "@/components/home-page-sections/Hero";
import Tools from '@/components/home-page-sections/Tools';
import Works from '@/components/home-page-sections/Works';
import Space from "@/components/ui/Space";
import Education from "@/components/home-page-sections/Education"



export default function Page() {
  return (
    <div className="">
        <Hero />
        <Space size="h-40 md:h-50" />
        <Works />
        <Space size="h-40 md:h-50" />
        <Experiences />
        <Space size="h-40 md:h-50" />
        <Education />
        {/* Competitions & Hackathons, hidden for now:
        <Space size="h-40 md:h-50" />
        <Achievements /> */}
        {/* <Space size="h-40 md:h-50" /> */}
        {/* <Certifications /> */}
        <Space size="h-40 md:h-50" />
        <Tools />
        <Space size="h-40 md:h-50" />
        <AboutMe />
        <Space size="h-40 md:h-50" />
        <ContactMe />
    </div>
  );
};

