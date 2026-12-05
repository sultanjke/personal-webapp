import Link from "next/link";
import HamburgerButton from "./HamburgerButton";
import DesktopHeaderTempalte from "./DesktopHeaderContainer";
import MobileHeaderTempalte from "./MobileHeaderContainer";
import LanguageSwitcher from "./LanguageSwitcher";
import { getDictionary, localeHome, type Locale } from "@/i18n";

const Header = ({ locale }: { locale: Locale }) => {
  return (
    <>
      <MobileHeaderTempalte>
        <MobileHeader locale={locale} />
      </MobileHeaderTempalte>
      <DesktopHeaderTempalte>
        <PublicWebsiteNav locale={locale} />
      </DesktopHeaderTempalte>
    </>
  );
};

export default Header;

function MobileHeader({ locale }: { locale: Locale }) {
  return (
    <div className="w-full max-w-page mx-auto flex items-center gap-3">
      <HamburgerButton label={getDictionary(locale).nav.openMenu} />
      {/* prefetch={false}: it links to the page you're on, so prefetching would only download it again */}
      <Link
        href={localeHome(locale)}
        prefetch={false}
        className="fs-sm fw-300 c-base11 tracking-wider font-display flex items-center"
      >
        mecheyev.xyz
      </Link>
      <LanguageSwitcher locale={locale} className="mis-auto" />
    </div>
  );
}

function PublicWebsiteNav({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;
  const home = localeHome(locale);
  return (
    <nav className="w-full font-display">
      <ul className="flex items-center gap-4  text-xs sm:text-base w-full ">
        <li className="flex items-center">
          {/* on the home page only the hash changes, so the browser just scrolls up; elsewhere it opens home */}
          <a
            href={`${home}#hero`}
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
        <li className="pis-2 b-l-1 b-base5A">
          <LanguageSwitcher locale={locale} />
        </li>
      </ul>
    </nav>
  );
}
