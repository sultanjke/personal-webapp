import { SocialIcons } from "./ui/social-icons";
import { TextLoop } from "./ui/text-loop";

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
      <svg viewBox="0 0 382 382" fill="currentColor" className="size-[18px]">
        <path d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472L341.91,330.654L341.91,330.654z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/mecheyev",
    brandIcon: "/icons/telegram.svg",
    icon: (
      <svg viewBox="0 0 100 100" fill="currentColor" className="size-[18px]">
        <path d="M88.723,12.142C76.419,17.238,23.661,39.091,9.084,45.047c-9.776,3.815-4.053,7.392-4.053,7.392s8.345,2.861,15.499,5.007c7.153,2.146,10.968-0.238,10.968-0.238l33.62-22.652c11.922-8.107,9.061-1.431,6.199,1.431c-6.199,6.2-16.452,15.975-25.036,23.844c-3.815,3.338-1.908,6.199-0.238,7.63c6.199,5.246,23.129,15.976,24.082,16.691c5.037,3.566,14.945,8.699,16.452-2.146c0,0,5.961-37.435,5.961-37.435c1.908-12.637,3.815-24.321,4.053-27.659C97.307,8.804,88.723,12.142,88.723,12.142z" />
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

const Footer = () => {
  return (
    <>
      <div className="h-20"></div>
      <footer className="px-4 relative isolate ">
        <div className=" absolute bottom-0 left-50% -translate-x-50%  w-full overflow-clip -z-10 pointer-events-none select-none">
          <DotGrid rows={24} cols={24} />
        </div>
        <div className=" max-w-page mx-auto "></div>
        <div className="max-w-page mx-auto">
          <div className="b-t-1 b-base4 mt-4 pt-8 pb-8 text-sm">
            <div className="flex items-center justify-between gap-4 text-left">
              <TextLoop className="text-xs text-zinc-500">
                <span>© 2026 Sultan Mecheyev</span>
                <span>Build. Ship. Earn.</span>
              </TextLoop>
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
        maskImage: "linear-gradient(to top, black 0%, black 20%,  transparent 60%)",
        WebkitMaskImage: "linear-gradient(to top, black  0%, black 20%, transparent 60%)",
      }}
    ></div>
  );
}
