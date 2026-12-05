import { SocialIcons } from "./ui/social-icons";
import { ClaudeThinking } from "./home-page-sections/ClaudeThinking";
import { getDictionary, type Locale } from "@/i18n";

const footerSocials = [
  {
    name: "GitHub",
    href: "https://github.com/sultanjke/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mecheyev/",
    brandIcon: "/icons/linkedin.svg",
    icon: (
      // viewBox cropped to the logo's bounds so it fills the 18px box, same as /icons/linkedin.svg
      <svg viewBox="2 2 12 12" fill="currentColor" className="size-[18px]">
        <path d="M12.225 12.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926 0-1.068.724-1.068 1.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95 1.684-.925 1.802 0 2.135 1.185 2.135 2.728l-.001 3.14zM4.67 5.715a1.037 1.037 0 01-1.032-1.031c0-.566.466-1.032 1.032-1.032.566 0 1.031.466 1.032 1.032 0 .566-.466 1.032-1.032 1.032zm.889 6.51h-1.78V6.498h1.78v5.727zM13.11 2H2.885A.88.88 0 002 2.866v10.268a.88.88 0 00.885.866h10.226a.882.882 0 00.889-.866V2.865a.88.88 0 00-.889-.864z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/mecheyev",
    brandIcon: "/icons/telegram.svg",
    icon: (
      // same circle and plane as /icons/telegram.svg (plane cut out), cropped to the circle
      <svg viewBox="2 2 28 28" fill="currentColor" className="size-[18px]">
        <path
          fillRule="evenodd"
          d="M16 2a14 14 0 1 0 0 28a14 14 0 1 0 0-28zM22.9866 10.2088C23.1112 9.40332 22.3454 8.76755 21.6292 9.082L7.36482 15.3448C6.85123 15.5703 6.8888 16.3483 7.42147 16.5179L10.3631 17.4547C10.9246 17.6335 11.5325 17.541 12.0228 17.2023L18.655 12.6203C18.855 12.4821 19.073 12.7665 18.9021 12.9426L14.1281 17.8646C13.665 18.3421 13.7569 19.1512 14.314 19.5005L19.659 22.8523C20.2585 23.2282 21.0297 22.8506 21.1418 22.1261L22.9866 10.2088Z"
        />
      </svg>
    ),
  },
  {
    name: "Kinopoisk",
    href: "https://www.kinopoisk.ru/user/mecheyev/",
    brandIcon: "/icons/kinopoisk.svg",
    icon: (
      <svg viewBox="0 0 1000 1000" fill="currentColor" className="size-[18px]">
        <clipPath id="footer-kinopoisk-clip">
          <circle cx="500" cy="500" r="500" />
        </clipPath>
        <path
          clipPath="url(#footer-kinopoisk-clip)"
          d="M1000,150L484.2,426.09L753,150H604L421,404.01V150H300v700H421V596.4L604,850h149L491.18,582.59L1000,850V720L535.92,533.82L1000,565V435l-461.14,29.98L1000,280V150z"
        />
      </svg>
    ),
  },
];

const Footer = ({ locale }: { locale: Locale }) => {
  const t = getDictionary(locale);
  return (
    <>
      <div className="h-20"></div>
      <footer className="px-4 relative isolate " suppressHydrationWarning>
        <div className=" absolute bottom-0 left-50% -translate-x-50%  w-full overflow-clip -z-10 pointer-events-none select-none">
          <DotGrid rows={24} cols={24} />
        </div>
        <div className=" max-w-page mx-auto "></div>
        <div className="max-w-page mx-auto">
          <div className="b-t-1 b-base4 mt-4 pt-8 pb-8 text-sm">
            <div className="flex items-center justify-between gap-4 text-left">
              {/* English: an easter egg, Claude Code's thinking line cycling through its thinking words; the other
                  languages show the copyright instead */}
              {t.footer.thinking ? (
                <ClaudeThinking phrase={t.footer.thinking} className="grow min-w-0 text-sm" />
              ) : (
                <span className="text-xs text-zinc-500">{t.footer.copyright}</span>
              )}
              <div className="flex justify-end">
                <SocialIcons socials={footerSocials} size="sm" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

// A small "+" near the top-center of every cell, drawn as one repeating SVG background
// instead of rows * cols text elements.
const PLUS_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='%23edeef0'%3E%3Crect x='50%25' y='11.4' width='8' height='1.2' transform='translate(-1.5)'/%3E%3Crect x='50%25' y='8' width='1.2' height='8' transform='translate(1.9)'/%3E%3C/svg%3E\")";

function DotGrid({ rows, cols }) {
  return (
    <div
      className="aspect-ratio-1/1 fade-y w-full min-w-50rem opacity-10"
      style={{
        backgroundImage: PLUS_PATTERN,
        backgroundSize: `calc(100% / ${cols}) calc(100% / ${rows})`,
        // sanitize.css sets no-repeat on every element, which would leave a single plus
        backgroundRepeat: "repeat",
        maskImage: "linear-gradient(to top, black 0%, black 20%,  transparent 60%)",
        WebkitMaskImage: "linear-gradient(to top, black  0%, black 20%, transparent 60%)",
      }}
    ></div>
  );
}
