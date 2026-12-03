'use client';

import { useGlobalContex } from '../Provider';

export default function HamburgerButton({ label }: { label: string }) {

  const {setIsSideMenuOpen} = useGlobalContex();
  return (
    <button
      className=" bf-i-ph-list before:mie-0"
      aria-label={label}
      onClick={() => setIsSideMenuOpen((state) => !state)}
    >
      <span className="sr-only">{label}</span>
    </button>
  );
}
