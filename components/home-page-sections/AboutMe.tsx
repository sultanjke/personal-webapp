import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import SITE_TEXT from "@/constants/SITE_TEXT";
import { SIGNATURE } from "@/constants/SIGNATURE";
import { Signature } from "@/components/ui/signature";

export default function AboutMe() {
  // the first paragraph is also the page's meta description (app/layout.tsx)
  const t = SITE_TEXT.about;
  return (
    <section className="relative" suppressHydrationWarning>
      <BluredCircle radius={150} top="85%" left="60%" color="c-gold2A" blur="200px" />
      <div className="mx-auto max-w-page  ">
        <ScrollReveal as="h2" className="H1" id="about">
          {t.heading}
        </ScrollReveal>
        <Space size="h-4" />
        <div className="space-y-4 c-gray11">
          {t.paragraphs.map((paragraph, i) => (
            // each paragraph fades in on scroll, a step after the one above
            <ScrollReveal as="p" key={paragraph} delay={i * 0.1}>
              {paragraph}
            </ScrollReveal>
          ))}
        </div>
        <Space size="h-6" />
        {/* my signature under the text, written in once it's scrolled into view */}
        <Signature signature={SIGNATURE} color="#ffffff" delay={0.3} inView />
      </div>
    </section>
  );
}
