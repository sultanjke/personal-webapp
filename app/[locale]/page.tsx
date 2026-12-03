import AboutMe from "@/components/home-page-sections/AboutMe";
// import Certifications from '@/components/home-page-sections/Certifications'; // hidden for now
// import Achievements from '@/components/home-page-sections/Achievements'; // hidden for now
import ContactMe from "@/components/home-page-sections/ContactMe";
import Experiences from "@/components/home-page-sections/Experiences";
import Hero from "@/components/home-page-sections/Hero";
import Tools from "@/components/home-page-sections/Tools";
import Works from "@/components/home-page-sections/Works";
import Space from "@/components/ui/Space";
import Education from "@/components/home-page-sections/Education";
import type { Locale } from "@/i18n";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  // the layout already 404s on anything that isn't a Locale
  const locale = (await params).locale as Locale;
  return (
    <div className="">
      <Hero locale={locale} />
      <Space size="h-40 md:h-50" />
      <Works locale={locale} />
      <Space size="h-40 md:h-50" />
      <Experiences locale={locale} />
      <Space size="h-40 md:h-50" />
      <Education locale={locale} />
      {/* Competitions & Hackathons, hidden for now:
        <Space size="h-40 md:h-50" />
        <Achievements /> */}
      {/* <Space size="h-40 md:h-50" /> */}
      {/* <Certifications /> */}
      <Space size="h-40 md:h-50" />
      <Tools locale={locale} />
      <Space size="h-40 md:h-50" />
      <AboutMe locale={locale} />
      <Space size="h-40 md:h-50" />
      <ContactMe locale={locale} />
    </div>
  );
}
