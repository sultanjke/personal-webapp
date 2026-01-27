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
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/mecheyev",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]">
        <path d="M21.8 3.2c-.3-.2-.7-.2-1.2 0L2.9 10.1c-.5.2-.8.5-.9.9-.1.5.1.9.6 1.2l4.9 2.3 1.9 6.2c.1.4.4.7.8.8h.2c.3 0 .6-.1.8-.3l2.8-2.8 5.1 3.7c.2.1.4.2.6.2.1 0 .2 0 .3 0 .4-.1.7-.4.8-.8l2.9-17.2c.1-.5-.1-.9-.5-1.1ZM18.6 7.1l-8.4 7.5c-.2.2-.4.5-.3.9l.6 2.1-1.1-3.6c-.1-.3-.3-.5-.6-.7L5.5 11.7l13.1-5.1Z" />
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
            <div className="flex flex-col gap-4 items-center text-center xs:flex-row xs:items-center xs:justify-between xs:text-left">
              <TextLoop className="text-xs text-zinc-500">
                <span>© 2026 Sultan Mecheyev</span>
                <span>Build. Ship. Earn.</span>
              </TextLoop>
              <div className="flex justify-center xs:justify-end w-full xs:w-auto">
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

function DotGrid({ rows, cols }) {
  return (
    <div
      className="grid aspect-ratio-1/1  justify-items-center fade-y w-full min-w-50rem opacity-10"
      style={{
        gridTemplateColumns: `repeat(${cols} , 1fr)`,
        gridTemplateRows: `repeat(${rows} , 1fr)`,
        // gap: `calc((100% - ${rows} * 0.25rem) / ${rows - 1})`,
        maskImage: "linear-gradient(to top, black 0%, black 20%,  transparent 60%)",
        WebkitMaskImage: "linear-gradient(to top, black  0%, black 20%, transparent 60%)",
      }}
    >
      {Array.from(Array(rows * cols).keys()).map((i) => {
        return (
          <div key={`dot-${i}`} className={`rd-full  w-1 h-1 `}>
            +
          </div>
        );
      })}
    </div>
  );
}
