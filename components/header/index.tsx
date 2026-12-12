import Link from "next/link";
import HamburgerButton from "./HamburgerButton";
import DesktopHeaderTempalte from "./DesktopHeaderContainer";
import MobileHeaderTempalte from "./MobileHeaderContainer";
import SITE_TEXT from "@/constants/SITE_TEXT";

const Header = () => {
  return (
    <>
      <MobileHeaderTempalte>
        <MobileHeader />
      </MobileHeaderTempalte>
      <DesktopHeaderTempalte>
        <PublicWebsiteNav />
      </DesktopHeaderTempalte>
    </>
  );
};

export default Header;

function MobileHeader() {
  return (
    <div className="w-full max-w-page mx-auto flex items-center gap-3">
      <HamburgerButton label={SITE_TEXT.nav.openMenu} />
      {/* prefetch={false}: it links to the page you're on, so prefetching would only download it again */}
      <Link href="/" prefetch={false} className="fs-sm fw-300 c-base11 tracking-wider font-display flex items-center">
        mecheyev.xyz
      </Link>
    </div>
  );
}

function PublicWebsiteNav() {
  const t = SITE_TEXT.nav;
  return (
    <nav className="w-full font-display">
      <ul className="flex items-center gap-4  text-xs sm:text-base w-full ">
        <li className="flex items-center">
          {/* on the home page only the hash changes, so the browser just scrolls up; elsewhere it opens home */}
          <a
            href="/#hero"
            className="rd-1 text-xs sm:text-base flex justify-center  items-center  tracking-wider fw-300"
          >
            mecheyev.xyz
          </a>
        </li>
        <li className="mis-auto">
          <a href="#works" className="hover:c-base11 rd-1">
            {t.works}
          </a>
        </li>
        <li>
          <a href="#tools" className="hover:c-base11 rd-1">
            {t.tools}
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:c-base11 rd-1">
            {t.contact}
          </a>
        </li>
      </ul>
    </nav>
  );
}
