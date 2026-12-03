"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

// A LogoCard face that expands in place to show `children` (instead of opening a modal), after the
// shadcn/ReUI "card billing usage" pattern: a smooth height transition (grid rows 0fr -> 1fr, so it
// animates to the content's real height). Clicking anywhere on the card opens it, and clicking it
// again closes it; the face is the actual toggle button, so it also works from the keyboard.
// Collapsed content is `inert`, so it's skipped by keyboard focus and screen readers.

// Cards sharing a `group` inside an ExpandableGroup open and close together (e.g. a grid row).
type GroupState = { isOpen: (group: string) => boolean; toggle: (group: string) => void };
const GroupContext = createContext<GroupState | null>(null);

export function ExpandableGroup({ children }: { children: ReactNode }) {
  const [openGroups, setOpenGroups] = useState<ReadonlySet<string>>(new Set());
  const value = useMemo<GroupState>(
    () => ({
      isOpen: (group) => openGroups.has(group),
      toggle: (group) =>
        setOpenGroups((prev) => {
          const next = new Set(prev);
          if (next.has(group)) next.delete(group);
          else next.add(group);
          return next;
        }),
    }),
    [openGroups]
  );
  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
}

export default function ExpandableCard({
  face,
  name,
  group,
  peek,
  toggleLabels = { show: "show details", hide: "hide details" },
  className = "",
  children,
}: {
  /** the always-visible part of the card; rendered inside the toggle button, so phrasing content only */
  face: ReactNode;
  /** what the details are about, for the toggle's accessible name (e.g. "Software Engineer at X") */
  name: string;
  /** cards with the same group (inside an ExpandableGroup) open and close together */
  group?: string;
  /** height of the details left showing (faded out) while collapsed, e.g. "2rem"; none by default */
  peek?: string;
  /** the toggle's accessible name follows "<name>: " with these, in the page's language */
  toggleLabels?: { show: string; hide: string };
  className?: string;
  children: ReactNode;
}) {
  const groupContext = useContext(GroupContext);
  const [ownOpen, setOwnOpen] = useState(false);
  const grouped = groupContext !== null && group !== undefined;
  const open = grouped ? groupContext.isOpen(group) : ownOpen;
  const toggle = () => (grouped ? groupContext.toggle(group) : setOwnOpen((o) => !o));
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  // React 18 drops an `inert` prop, so toggle the attribute directly
  useEffect(() => {
    panelRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  // `data-expanded` (used by the phone layout rules in globals.css) stays on until the closing
  // animation has finished, so the card doesn't jump back to half width while it still shrinks
  const [closing, setClosing] = useState(false);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return;
    }
    if (!wasOpen.current) return; // first render: nothing is closing
    wasOpen.current = false;
    setClosing(true);
    const timer = setTimeout(() => setClosing(false), 500);
    return () => clearTimeout(timer);
  }, [open]);

  // a click anywhere on the card toggles it, except on links/controls inside the details or while
  // selecting text; clicks (and Enter/Space) on the face button bubble up to here too
  const onCardClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, input, select, textarea, button:not([data-card-toggle])")) return;
    if (window.getSelection()?.toString()) return;
    toggle();
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the face button is the keyboard-accessible toggle; this only widens the mouse target
    <div
      onClick={onCardClick}
      data-expanded={open || closing ? "" : undefined}
      // `data-open` follows the state immediately (e.g. for .peek-push in globals.css)
      data-open={open ? "" : undefined}
      className={`group relative isolate w-full flex flex-col text-left p-3 sm:p-4 bg-white rd-3 light:shadow-[0_0_0_1px_#e0e1e6,0_1px_3px_rgb(0_0_0/0.05)] cursor-pointer ${className}`}
    >
      <button
        type="button"
        data-card-toggle
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${name}: ${open ? toggleLabels.hide : toggleLabels.show}`}
        className="flex flex-col w-full text-left bg-transparent b-0 p-0 rd-2 cursor-pointer"
      >
        {face}
      </button>
      <div
        id={panelId}
        ref={panelRef}
        className="grid"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 500ms ease-in-out",
          // while collapsed, the peek fades out to nothing (a mask, so no overlay shows against the
          // card's grain), hinting there's more; it lifts when the card opens
          ...(peek &&
            !open && {
              WebkitMaskImage: "linear-gradient(to bottom, #000, transparent)",
              maskImage: "linear-gradient(to bottom, #000, transparent)",
            }),
        }}
      >
        {/* while collapsed the 0fr row still keeps `peek` of the details showing */}
        <div className="overflow-hidden" style={{ minHeight: peek ?? 0 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
