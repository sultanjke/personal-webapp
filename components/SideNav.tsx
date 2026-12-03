"use client";

import { createContext, useContext, useState } from "react";
import MobileOnly from "./ui/MobileOnly";
import Button from "./ui/button";
import Icon from "@/components/ui/Icon";
import { useGlobalContex } from "./Provider";
import { getDictionary, localeHome, type Locale } from "@/i18n";

const NavContext = createContext<{ isCollapsed: boolean; setIsCollapsed: (v: boolean) => void }>({
  isCollapsed: false,
  setIsCollapsed: () => {},
});

export default function SideMenu({ locale }: { locale: Locale }) {
  const { isSideMenuOpen } = useGlobalContex();
  return (
    <>
      <MobileSideMenuOverlay label={getDictionary(locale).nav.closeMenu} />
      <MobileOnly>
        <div className={` aside w-sidebar bg-gray2 z-30 h-full  ${isSideMenuOpen && "drawer-open"}`}>
          <SideNav locale={locale} className={`text-sm  shd-titned-3  h-full `} />
        </div>
      </MobileOnly>
    </>
  );
}

const MobileSideMenuOverlay = ({ label }: { label: string }) => {
  const { isSideMenuOpen, setIsSideMenuOpen } = useGlobalContex();
  return (
    <div
      className={` drawer-overlay sm:hidden fixed z-20 inset-0 bg-black2A
             transition-opacity duration-600 ease-in-out
             ${isSideMenuOpen ? "opacity-100 select-none backdrop-blur-4" : "pointer-events-none opacity-0 "}`}
      title={label}
      aria-label={label}
      onClick={() => setIsSideMenuOpen(false)}
    >
      <span className="sr-only">{label}</span>
    </div>
  );
};

function SideNav({ locale, className }: { locale: Locale; className: string }) {
  const { isSideMenuOpen, setIsSideMenuOpen } = useGlobalContex();
  const [isCollapsed, _setIsCollapsed] = useState(false);

  const setIsCollapsed = (v) => {
    document.documentElement.style.setProperty("--sidebar-width", v ? "4rem" : "14.5rem");
    _setIsCollapsed(v);
  };

  return (
    <NavContext.Provider value={{ isCollapsed, setIsCollapsed }}>
      <nav aria-label="primary" className={className} style={{ display: "grid", gridTemplateRows: "auto 1fr" }}>
        <MobileOnly>
          <div className="flex mt-3 ml-1">
            <Button
              variation="text"
              className="!rd-full"
              iconButton
              aria-label={getDictionary(locale).nav.closeMenu}
              onClick={() => {
                setIsSideMenuOpen(false);
              }}
            >
              <Icon name="bf-i-ph-x" subdued={false} />
            </Button>
          </div>
        </MobileOnly>
        <div className="p-4 flex flex-col gap-6 sm:gap-3 text-lg  ">
          <PublicWebsiteNav locale={locale} setIsSideMenuOpen={setIsSideMenuOpen} />
        </div>
      </nav>
    </NavContext.Provider>
  );
}

function NavLink({ href, className, children, onClick }) {
  const { isCollapsed } = useContext(NavContext);
  return (
    <a href={href} className={className} onClick={onClick}>
      <span className={`${isCollapsed ? "sr-only" : ""}`}>{children}</span>
    </a>
  );
}

function PublicWebsiteNav({ locale, setIsSideMenuOpen }) {
  const t = getDictionary(locale).nav;
  return (
    <>
      <div className="h-2"></div>

      <NavLink
        href={localeHome(locale)}
        className="hover:c-base11"
        onClick={() => {
          setIsSideMenuOpen(false);
        }}
      >
        mecheyev.xyz
      </NavLink>
      <NavLink
        href="#works"
        className="hover:c-base11"
        onClick={() => {
          setIsSideMenuOpen(false);
        }}
      >
        {t.works}
      </NavLink>
      <NavLink
        href="#tools"
        className="hover:c-base11"
        onClick={() => {
          setIsSideMenuOpen(false);
        }}
      >
        {t.tools}
      </NavLink>
      <NavLink
        href="#contact"
        className="hover:c-base11"
        onClick={() => {
          setIsSideMenuOpen(false);
        }}
      >
        {t.contactMe}
      </NavLink>
    </>
  );
}
