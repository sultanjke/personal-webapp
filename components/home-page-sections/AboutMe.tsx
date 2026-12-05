import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";
import RoleWords from "./RoleWords";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { getDictionary, type Locale } from "@/i18n";

export default function AboutMe({ locale }: { locale: Locale }) {
  // the first paragraph is also the page's meta description (app/[locale]/layout.tsx)
  const t = getDictionary(locale).about;
  return (
    <section className="relative" suppressHydrationWarning>
      <BluredCircle radius={150} top="85%" left="60%" color="c-gold2A" blur="200px" />
      <div className="mx-auto max-w-page  ">
        <ScrollReveal as="h2" className="H1" id="about">
          {t.heading}
        </ScrollReveal>
        <Space size="h-4" />
        <div className="space-y-4 c-gray11">
          {t.paragraphs.map((paragraph, i) =>
            // each paragraph fades in on scroll, a step after the one above; the one naming the roles
            // animates them too (RoleWords)
            paragraph.includes("{developer}") ? (
              <ScrollReveal key={paragraph} delay={i * 0.1}>
                <RoleWords text={paragraph} roles={t.roles} />
              </ScrollReveal>
            ) : (
              <ScrollReveal as="p" key={paragraph} delay={i * 0.1}>
                {paragraph}
              </ScrollReveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
