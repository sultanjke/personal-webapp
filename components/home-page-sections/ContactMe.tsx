"use client";

import LinkButton from "@/components/ui/button/LinkButton";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import Button from "@/components/ui/button";
import Icon from "@/components/ui/Icon";
import Space from "../ui/Space";
import GradientBorderOverlay from "../ui/GradientBorderOverlay";
import { Magnetic } from "@/components/ui/magnetic";
import { getCalApi } from "@calcom/embed-react";
import { useEffect, useRef } from "react";
import { getDictionary, type Locale } from "@/i18n";

// "Schedule a call" opens Cal.com's booking modal. Its script (app.cal.com/embed/embed.js) loads only once it may
// be needed, not with the page: when Contact comes within 1000px of the screen, or the button is pointed at,
// focused or clicked. A click before it's in opens the modal as soon as it arrives (the Cal API queues calls).
let calApi: ReturnType<typeof getCalApi> | undefined;
function loadCal() {
  calApi ??= getCalApi({ namespace: "30min" }).then((cal) => {
    cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    return cal;
  });
  return calApi;
}
function openCal() {
  loadCal().then((cal) => cal("modal", { calLink: "mecheyev/30min", config: { layout: "month_view" } }));
}

export default function ContactMe({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      loadCal();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        loadCal();
      },
      { rootMargin: "1000px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative isolate" suppressHydrationWarning>
      <div className="mx-auto max-w-page  ">
        <div className="max-w-page mx-auto b-base5">
          <ScrollReveal as="h2" className="H1" id="contact">
            {t.heading}
          </ScrollReveal>
          <Space size="h-4" />
          <ScrollReveal as="p" className="c-base11" delay={0.08}>
            {t.intro}
          </ScrollReveal>
          <ScrollReveal as="p" className="c-gray11" delay={0.16}>
            {t.text}
          </ScrollReveal>
          <div className="h-6"></div>
          <ScrollReveal as="ul" className="grid xs:flex  gap-4 " delay={0.24}>
            <li>
              <Magnetic>
                <GlassButton white onClick={openCal} onPointerEnter={loadCal} onFocus={loadCal}>
                  <Icon name="bf-i-ph-phone" className="-mb-0.2em" />
                  {t.scheduleCall}
                </GlassButton>
              </Magnetic>
            </li>
            <li>
              <Magnetic>
                <GlassButton white target="_blank" href="mailto:s.mecheyev@outlook.com">
                  <Icon name="bf-i-ph-envelope-simple" className="-mb-0.2em" />
                  {t.emailMe}
                </GlassButton>
              </Magnetic>
            </li>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function GlassButton({
  href,
  target,
  children,
  accent = false,
  white = false,
  ...props
}: {
  children: React.ReactNode;
  accent?: boolean;
  white?: boolean;
} & (
  | ({ href: string; target?: string } & Omit<React.ComponentPropsWithoutRef<"a">, "href" | "target" | "children">)
  | ({ href?: undefined; target?: undefined } & React.ComponentPropsWithoutRef<"button">)
)) {
  if (typeof href === "string") {
    const anchorProps = props as Omit<React.ComponentPropsWithoutRef<"a">, "href" | "target" | "children">;
    return (
      <LinkButton
        href={href}
        target={target}
        {...anchorProps}
        variation="outline"
        preStyled={false}
        className={`b-1 fw-500 cursor-pointer appearance-none underline-none text-center whitespace-nowrap leading-1em
      focus-visible:outline-accent11
      focus:outline-accent9
      focus:outline-offset-3
      focus:outline-1.5
      items-center gap-3 lt-xs:!grid  xs:min-w-10 h-2.75em px-1em rd-0.5em block flex items-center justify-center
      ${
        white
          ? "bg-white c-black hover:bg-gray-200 b-transparent light:bg-base12 light:c-base1 light:hover:bg-base11"
          : `!b-transparent relative !b-0 !rd-2 !bg-transparent  from-transparent bg-gradient-to-br ${
              accent ? "to-accent3A hover:to-accent4A" : "to-base3A hover:to-base4A"
            }`
      }
      transition ease duration-150ms relative group`}
        style={{ gridTemplateColumns: "1em 1fr 1em" }}
      >
        {!white && (
          <GradientBorderOverlay
            direction="to bottom right"
            from={accent ? "from-accent5A group:hover:from-accent6A" : "from-base5"}
          />
        )}
        {children}
      </LinkButton>
    );
  }

  const buttonProps = props as React.ComponentPropsWithoutRef<"button">;
  return (
    <LinkButton
      variation="outline"
      preStyled={false}
      className={`b-1 fw-500 cursor-pointer appearance-none underline-none text-center whitespace-nowrap leading-1em
      focus-visible:outline-accent11
      focus:outline-accent9
      focus:outline-offset-3
      focus:outline-1.5
      items-center gap-3 lt-xs:!grid  xs:min-w-10 h-2.75em px-1em rd-0.5em block flex items-center justify-center
      ${
        white
          ? "bg-white c-black hover:bg-gray-200 b-transparent light:bg-base12 light:c-base1 light:hover:bg-base11"
          : `!b-transparent relative !b-0 !rd-2 !bg-transparent  from-transparent bg-gradient-to-br ${
              accent ? "to-accent3A hover:to-accent4A" : "to-base3A hover:to-base4A"
            }`
      }
      transition ease duration-150ms relative group`}
      style={{ gridTemplateColumns: "1em 1fr 1em" }}
      {...buttonProps}
    >
      {!white && (
        <GradientBorderOverlay
          direction="to bottom right"
          from={accent ? "from-accent5A group:hover:from-accent6A" : "from-base5"}
        />
      )}
      {children}
    </LinkButton>
  );
}

function GlassLinkButton({
  href,
  target,
  children,
  accent = false,
}: {
  href: string;
  target?: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <LinkButton
      {...{ target, href }}
      variation="outline"
      preStyled={false}
      className={`b-1 fw-500 cursor-pointer appearance-none underline-none text-center whitespace-nowrap leading-1em
      focus-visible:outline-accent11
      focus:outline-accent9
      focus:outline-offset-3
      focus:outline-1.5
      items-center gap-3 lt-xs:!grid  xs:min-w-10 h-2.75em px-1em rd-0.5em block flex items-center justify-center
      !b-transparent relative !b-0 !rd-2 !bg-transparent from-transparent bg-gradient-to-br ${
        accent ? "to-accent3A hover:to-accent4A" : "to-base3A hover:to-base4A"
      }
      transition ease duration-150ms relative group`}
      style={{ gridTemplateColumns: "1em 1fr 1em" }}
    >
      <GradientBorderOverlay
        direction="to bottom right"
        from={accent ? "from-accent5A group:hover:from-accent6A" : "from-base5"}
        // via={accent ? "from-accent5A" : "from-base5A"}
        // to={accent ? "from-accent5A" : "from-base5A"}
      />
      {children}
    </LinkButton>
  );
}
