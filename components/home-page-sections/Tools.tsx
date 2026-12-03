"use client";

import BluredCircle from "./BluredCircle";
import Icon from "@/components/ui/Icon";
import Space from "../ui/Space";
import Button from "../ui/button";
import ToolTip from "../ui/Tooltip";
import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import GradientBorderOverlay from "../ui/GradientBorderOverlay";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { PostgreSQL } from "developer-icons";
import { getDictionary, type Locale } from "@/i18n";

function generateGlowGradient(color: string) {
  return `radial-gradient(circle, ${color} 10%, transparent 20%),
  radial-gradient(circle at 40% 40%, ${color} 5%, transparent 15%),
  radial-gradient(circle at 60% 60%, ${color} 10%, transparent 20%),
  radial-gradient(circle at 40% 60%, ${color} 10%, transparent 20%),
  repeating-conic-gradient(
    from 236.84deg at 50% 50%,
    ${color} 0%,
    ${color} calc(25% / var(--repeating-conic-gradient-times)),
    ${color} calc(50% / var(--repeating-conic-gradient-times)),
    ${color} calc(75% / var(--repeating-conic-gradient-times)),
    ${color} calc(100% / var(--repeating-conic-gradient-times))
  )`;
}

export default function Tools({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).tools;
  const [glowingCategory, setGlowingCategory] = useState<"favorite" | "most-used" | "painful" | null>(null);
  const [isToolitip1Open, setIsTooltip1Open] = useState<boolean>(false);
  const [isToolitip2Open, setIsTooltip2Open] = useState<boolean>(false);
  const [isToolitip3Open, setIsTooltip3Open] = useState<boolean>(false);
  // starts as mobile so the pointer-driven GlowingEffect is never mounted on phones;
  // desktops enable it right after hydration
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate">
      <BluredCircle radius={200} top="100%" left="60%" color="c-bronze2A" blur="200px" className="hidden md:block" />
      <BluredCircle radius={200} top="50%" left="70%" color="c-sage2A " blur="200px" className="hidden md:block" />
      <BluredCircle
        radius={200}
        top="50%"
        left="20%"
        color="c-violet2A opacity-70"
        blur="200px"
        className="hidden md:block"
      />
      <div className="mx-auto max-w-page  ">
        {/* wraps when the heading is long (e.g. in Russian) instead of pushing the buttons off-screen */}
        <ScrollReveal className="flex flex-wrap justify-between gap-x-8 gap-y-3">
          <h2 className="H1" id="tools">
            {t.heading}
          </h2>
          <div className="flex items-center gap-3">
            <ButtonWithToolTip
              label={
                <>
                  <Icon name="bf-i-ph-heart" />
                  <span className="sr-only">{t.favoriteLabel}</span>
                </>
              }
              category="favorite"
              tooltipContent={<p>{t.favorite}</p>}
              glowingCategory={glowingCategory}
              isToolTipOpen={isToolitip1Open}
              setIsTooltipOpen={setIsTooltip1Open}
              setGlowingCategory={setGlowingCategory}
            />
            <ButtonWithToolTip
              label={
                <>
                  <Icon name="bf-i-ph-wrench" />
                  <span className="sr-only">{t.mostUsedLabel}</span>
                </>
              }
              category="most-used"
              tooltipContent={<p>{t.mostUsed}</p>}
              glowingCategory={glowingCategory}
              isToolTipOpen={isToolitip2Open}
              setIsTooltipOpen={setIsTooltip2Open}
              setGlowingCategory={setGlowingCategory}
            />
            <ButtonWithToolTip
              label={
                <>
                  <Icon name="bf-i-ph-syringe" />
                  <span className="sr-only">{t.painfulLabel}</span>
                </>
              }
              category="painful"
              tooltipContent={<p>{t.painful}</p>}
              glowingCategory={glowingCategory}
              isToolTipOpen={isToolitip3Open}
              setIsTooltipOpen={setIsTooltip3Open}
              setGlowingCategory={setGlowingCategory}
            />
          </div>
        </ScrollReveal>
        <Space size="h-4" />

        {/* the tiles fade up one after another once the grid scrolls into view */}
        <motion.ul
          className="toolkit__grid"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={TILES_REVEAL}
        >
          <Li
            className="c-white"
            bgGradient="!bg-gradient-to-br from-purple1A via-25%  to-purple1 via-transparent"
            borderGradeintFrom="from-violet4"
            glowColor="bg-violet3A"
            glowBlur="blur-90"
            glowOpacity="opacity-30"
            gridPosition="g-col-1/4 g-row-1/3 xxs:g-col-1/4 xxs:g-row-1/4"
            spotlightColor="#ffffff"
            src="/tool-logos/nextjs.svg"
            alt="NEXTjs"
            size="w-5/10"
            isGlowing={glowingCategory === "most-used"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient=" bg-gradient-to-br from-transparent   to-sky2A  "
            borderGradeintFrom="from-sky4A"
            glowColor="bg-sky3A"
            glowBlur="blur-70"
            glowOpacity="opacity-40"
            gridPosition="g-col-3/5 g-row-3/5  xxs:g-col-4/6 xxs:g-row-1/3"
            spotlightColor="#61DAFB"
            src="/tool-logos/react.svg"
            alt="React"
            size="w-7/10"
            isGlowing={glowingCategory === "most-used" || glowingCategory === "favorite"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient="bg-gradient-to-b from-transparent via-transparent to-slate2"
            borderGradeintFrom="from-sand4A"
            glowColor="bg-bronze4A"
            gridPosition="g-col-1/3 g-row-7/8  xxs:g-col-7/9 xxs:g-row-5/6"
            spotlightColor="#ffffff"
            src="/tool-logos/shadcnui.svg"
            size="w-8/10"
            alt="shadcn/ui"
            isGlowing={glowingCategory === "favorite"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient="  bg-gradient-to-b from-transparent via-transparent  to-mint2A"
            borderGradeintFrom="from-green3A"
            glowColor="bg-mint3A"
            glowBlur="blur-80"
            glowOpacity="opacity-60"
            gridPosition="g-col-3/5 g-row-7/8  xxs:g-col-6/9 xxs:g-row-1/2"
            spotlightColor="#3ECF8E"
            src="/tool-logos/supabase.svg"
            size="w-7/10"
            alt="Supabase"
            isGlowing={glowingCategory === "favorite"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient=" bg-gradient-to-b from-mauve1A via-mauve1 to-mauve2A "
            borderGradeintFrom="from-gold4A"
            glowColor="bg-blue3A"
            gridPosition="g-col-1/3 g-row-4/5    xxs:g-col-4/6 xxs:g-row-3/4"
            spotlightColor="#1E63ED"
            src="/tool-logos/docker-logo-white.svg"
            size="w-6/10"
            alt="docker"
            isGlowing={glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient="bg-gradient-to-b from-bronze1A via-orange1A via-55% to-orange3A "
            borderGradeintFrom="from-amber3A"
            glowColor="bg-amber3A"
            gridPosition="g-col-4/5 g-row-1/3  xxs:g-col-6/7 xxs:g-row-2/4"
            spotlightColor=" #F05032"
            src="tool-logos/aws.svg"
            alt="AWS"
            size="w-7/10"
            isGlowing={glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            className="lt-xxs:a"
            bgGradient="bg-gradient-to-b from-transparent from-30%  to-lime3A "
            borderGradeintFrom="from-lime4A"
            glowColor="bg-lime3A"
            glowBlur="blur-50"
            glowOpacity="opacity-50"
            gridPosition="g-col-2/3 g-row-3/4  xxs:g-col-7/9 xxs:g-row-2/4 "
            spotlightColor="#339933"
            src="/tool-logos/nodejs.svg"
            alt="NodeJS"
            size="xxs:w-8/10"
            isGlowing={glowingCategory === "most-used"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />

          <Li
            bgGradient=" dark bg-gradient-to-b from-sand1A via-sand1A to-bronze2A"
            borderGradeintFrom="from-bronze5A"
            glowColor="bg-ruby3A"
            glowBlur="blur-90"
            glowOpacity="opacity-30"
            gridPosition="g-col-1/4 g-row-5/7  xxs:g-col-4/7 xxs:g-row-4/6"
            spotlightColor="#F24E1E"
            src="/tool-logos/figma.svg"
            alt="Figma"
            isGlowing={glowingCategory === "most-used"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            className="!hidden xxs:!flex col-span-2 justify-center"
            bgGradient=" bg-gradient-to-b from-transparent via-transparent to-bronze2 "
            borderGradeintFrom="from-sand4A"
            glowColor="bg-indigo3A"
            gridPosition="g-col-7/8 g-row-5/6  xxs:g-col-7/9 xxs:g-row-4/5"
            spotlightColor="#4B0082"
            src="/tool-logos/prisma.svg"
            size="w-6/10"
            alt="prisma"
            isGlowing={glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            className="col-span-2"
            bgGradient=" bg-gradient-to-b from-cyan1A via-cyan2A to-cyan3A"
            borderGradeintFrom="from-cyan4A"
            glowColor="bg-cyan3A"
            gridPosition="g-col-3/5 g-row-8/9  xxs:g-col-2/4 xxs:g-row-5/6"
            spotlightColor="#38BDF8"
            src="/tool-logos/tailwindcss.svg"
            size="w-9/10"
            alt="TailwindCSS"
            isGlowing={glowingCategory === "most-used" || glowingCategory === "favorite"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient="bg-gradient-to-b from-transparent via-transparent to-green1A"
            borderGradeintFrom="from-mint4A"
            glowColor="bg-mint3A"
            glowBlur="blur-50"
            glowOpacity="opacity-80"
            gridPosition="g-col-1/3 g-row-8/9  xxs:g-col-1/3 xxs:g-row-4/5"
            spotlightColor="#009688"
            src="/tool-logos/fastapi.svg"
            size="w-6/10"
            alt="FastAPI"
            isGlowing={glowingCategory === "favorite" || glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient="bg-gradient-to-b from-sky1A via-sky2A via-55% to-sky3A "
            borderGradeintFrom="from-sky4A"
            glowColor="bg-sky3A"
            gridPosition="g-col-1/2 g-row-3/4  xxs:g-col-3/4 xxs:g-row-4/5"
            spotlightColor="#FFFFFF"
            IconComponent={PostgreSQL}
            alt="PostgreSQL"
            size="w-10"
            isGlowing={glowingCategory === "most-used" || glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          {/*<Li
            bgGradient="bg-gradient-to-b from-slate2A via-indigo3A to-indigo4A "
            borderGradeintFrom="from-indigo4A"
            glowColor="bg-indigo3A"
            gridPosition="g-col-4/5 g-row-6/7  xxs:g-col-8/9 xxs:g-row-5/6"
            spotlightColor="#FFFFFF"
            src="/tool-logos/typescript.svg"
            size="w-6/10"
            alt="TypeScript"
            isGlowing={glowingCategory === "favorite" || glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          <Li
            bgGradient=" bg-gradient-to-b from-base2A via-yellow3A to-yellow4A"
            borderGradeintFrom="from-yellow4A"
            glowColor="bg-yellow3A"
            gridPosition="g-col-4/5 g-row-5/6  xxs:g-col-7/8 xxs:g-row-5/6"
            spotlightColor="#F7DF44"
            src="/tool-logos/javascript.svg"
            size="w-6/10"
            alt="JavaScript"
            isGlowing={glowingCategory === "favorite" || glowingCategory === "painful"}
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />*/}
          <Li
            bgGradient="bg-gradient-to-b from-green1A via-green2A to-green3A"
            borderGradeintFrom="from-green4A"
            glowColor="bg-mauve3A"
            glowBlur="blur-50"
            glowOpacity="opacity-80"
            gridPosition="g-col-4/5 g-row-5/7  xxs:g-col-1/2 xxs:g-row-5/6"
            spotlightColor="#3ECF8E"
            src="/tool-logos/neon-2.svg"
            alt="Neon"
            size="w-6/10"
            glowingCategory={glowingCategory}
            isMobile={isMobile}
          />
          {/* <Li className="  bg-amber4 dark"
          src="/tool-logos/javascript.svg" alt="JavaScript" size="w-9/10" /> */}
        </motion.ul>
      </div>
    </section>
  );
}

// the tools grid's reveal: the grid staggers its tiles; each fades up and settles from a touch smaller
const TILES_REVEAL: Variants = { visible: { transition: { staggerChildren: 0.035 } } };
const TILE_REVEAL: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// logos drawn in white (or with white parts): in the light theme they're inverted, keeping their hues
// (.tool-logo-mono in globals.css)
const MONO_LOGOS = new Set([
  "/tool-logos/nextjs.svg",
  "/tool-logos/react.svg",
  "/tool-logos/shadcnui.svg",
  "/tool-logos/supabase.svg",
  "/tool-logos/docker-logo-white.svg",
  "tool-logos/aws.svg",
  "/tool-logos/nodejs.svg",
  "/tool-logos/prisma.svg",
  "/tool-logos/tailwindcss.svg",
  "/tool-logos/neon-2.svg",
]);

function Li(props) {
  const gradient = props.spotlightColor ? generateGlowGradient(props.spotlightColor) : undefined;
  return (
    <motion.li
      variants={TILE_REVEAL}
      className={`toolkit__grid-item empty:b-transparent bg-origin-border relative isolate ${props.className} ${
        props.gridPosition
      }
      ${props.glowingCategory && !props.isGlowing ? "grayscale-95" : "grayscale-0"}
      transition-filter duration-1s ease
      `}
    >
      {!props.isMobile && (
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={1}
          gradient={gradient}
        />
      )}

      <GlowOverlay
        className={`-z-3 rd-inherit  ${props?.glowColor ?? "bg-base4A"}
        ${props.glowBlur ?? "blur-20"} mix-blend-overlay
        ${props.glowingCategory && props.isGlowing ? props.glowOpacity ?? "opacity-100" : "opacity-0"}
        transition-filter transition-opacity duration-1s ease`}
      />
      <BgOverlay
        className="bg-base1 opacity-30 rd-inherit -z-2 md:backdrop-blur-20"
        style={{ top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <BgOverlay
        className={` rd-inherit -z-1 bg-gradient-to-b ${props.bgGradient}`}
        style={{
          "--un-gradient-shape": "135deg",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      <GradientBorderOverlay from={props?.borderGradeintFrom} to="to-transparent" direction="135deg" />
      <div className="flex justify-center items-center p-4  xxs:!p-3 xs:p-4 sm:p-4 h-full relative z-10 rounded-[inherit]">
        {props.icon && <Icon name={props.icon} className={`${props.size}`} />}
        {props.IconComponent && <props.IconComponent className={`h-auto ${props?.size}`} aria-label={props.alt} />}
        {props.src && (
          <img
            src={props.src}
            alt={props.alt}
            className={`object-cover  ${props?.size} ${MONO_LOGOS.has(props.src) ? "tool-logo-mono" : ""}`}
          />
        )}
      </div>
    </motion.li>
  );
}

function BgOverlay({ className, style = {} }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        ...style,
      }}
      className={`${className}`}
    ></div>
  );
}

function GlowOverlay({ className }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
      }}
      className={`${className}`}
    ></div>
  );
}

function ButtonWithToolTip({
  label,
  category,
  tooltipContent,
  glowingCategory,
  isToolTipOpen,
  setIsTooltipOpen,
  setGlowingCategory,
}) {
  return (
    <ToolTip
      open={glowingCategory === category || isToolTipOpen}
      setOpen={setIsTooltipOpen}
      trigger={
        <Button
          iconButton
          variation={glowingCategory === category ? "outline-accent" : "ghost"}
          onClick={() => {
            if (glowingCategory === category) {
              setGlowingCategory(null);
            } else {
              setGlowingCategory(category);
            }
          }}
          className={`!b-transparent relative !b-0 !rd-2 !bg-transparent    hover:bg-gradient-to-b from-transparent ${
            glowingCategory === category ? "bg-gradient-to-b to-cyan3A !c-cyan9" : " to-cyan2A"
          } transition ease duration-150ms`}
        >
          <GlowOverlay
            className={`-z-1 bg-cyan3A blur-20 mix-blend-overlay ${
              glowingCategory === category ? "opacity-100" : "opacity-0"
            }`}
          />
          <GradientBorderOverlay
            from={glowingCategory === category ? "from-accent5A" : "from-base5A"}
            via={glowingCategory === category ? "via-accent2A" : "via-base2A"}
            to="transparent"
            direction="135deg"
          />
          <GradientBorderOverlay
            from="transparent"
            via={glowingCategory === category ? "via-accent2A" : "via-base2A"}
            to={glowingCategory === category ? "to-accent4A" : "to-base4A"}
            direction="135deg"
          />
          {label}
        </Button>
      }
    >
      {tooltipContent}
    </ToolTip>
  );
}
