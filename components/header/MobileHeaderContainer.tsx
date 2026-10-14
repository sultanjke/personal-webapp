"use client";

export default function MobileHeaderTempalte({ children }) {
  return (
    <header className={` isolate   sm:hidden    z-10 h-16 grid z-200  `}>
      {/* <BackdropBlurOverlay isOnTop={isOnTop} /> */}
      <div className="flex items-center  px-4 z-1" style={{ gridArea: "1/1/-1/-1" }}>
        {children}
      </div>
    </header>
  );
}

function BackdropBlurOverlay({ isOnTop }) {
  return (
    <div
      style={{ gridArea: "1/1/-1/-1" }}
      className={`  h-full w-full  bg-base2A  b-b-1 b-base3A backdrop-blur-20  opacity-100
       transition-opacity duration-250ms ease`}
    ></div>
  );
}
