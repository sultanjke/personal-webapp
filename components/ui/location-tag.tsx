"use client";

import { useEffect, useMemo, useState } from "react";

interface LocationTagProps {
  city?: string;
  country?: string;
  cityCode?: string;
  timeZone?: string;
  timezone?: string;
  className?: string;
  size?: "sm" | "md";
  variant?: "default" | "compact";
  showArrow?: boolean;
  showTimeInCompact?: boolean;
  compactContent?: "city" | "time" | "city-time";
}

function getTimeParts(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
    timeZoneName: "short",
  });
  const parts = formatter.formatToParts(date);
  const hour = parts.find((p) => p.type === "hour")?.value ?? "";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "";
  const timeZoneName = parts.find((p) => p.type === "timeZoneName")?.value ?? timeZone;
  return { time: `${hour}:${minute}`, timeZoneName };
}

export function LocationTag({
  city = "Atyrau",
  country = "Kazakhstan",
  cityCode,
  timeZone,
  timezone,
  className = "",
  size = "md",
  variant = "default",
  showArrow = true,
  showTimeInCompact = false,
  compactContent = "city",
}: LocationTagProps) {
  const resolvedTimeZone = timeZone ?? timezone ?? "Asia/Almaty";
  const [isHovered, setIsHovered] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [timeZoneLabel, setTimeZoneLabel] = useState("");
  const [isOffHours, setIsOffHours] = useState(false);

  const sizeClasses = useMemo(() => {
    if (size === "sm") {
      return {
        container: "gap-2.5 px-3 py-2",
        text: "text-xs",
        dot: "h-2 w-2",
        arrow: "h-2.5 w-2.5",
      };
    }
    return {
      container: "gap-3 px-4 py-2.5",
      text: "text-sm",
      dot: "h-2 w-2",
      arrow: "h-3 w-3",
    };
  }, [size]);

  const isCompact = variant === "compact";
  const compactShowTimeOnly = isCompact && compactContent === "time";
  const compactShowCityTime = isCompact && compactContent === "city-time";
  const shouldShowTime = (!isCompact || showTimeInCompact) && !compactShowTimeOnly;
  const timeOffsetClass = "left-0";

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const { time, timeZoneName } = getTimeParts(now, resolvedTimeZone);
      setCurrentTime(time);
      setTimeZoneLabel(timeZoneName);

      const parts = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: resolvedTimeZone,
      }).formatToParts(now);
      const hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
      const minute = parseInt(parts.find((p) => p.type === "minute")?.value ?? "0", 10);
      const isLate = hour === 23 && minute >= 25;
      const isEarly = hour < 8;
      setIsOffHours(isLate || isEarly);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [resolvedTimeZone]);

  return (
    <button
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onClick={() => {
        if (isCompact && showTimeInCompact) {
          setIsHovered((prev) => !prev);
        }
      }}
      className={`group relative flex items-center rounded-xl b-1 b-base4A bg-base2A transition ease duration-200ms hover:b-base5A hover:bg-base3A ${sizeClasses.container} ${className}`}
      aria-label={`${city}, ${country}`}
      type="button"
    >
      <div className="relative flex items-center justify-center">
        <span className={`relative flex ${sizeClasses.dot}`}>
          <span
            className={`absolute inline-flex h-full w-full location-tag__ping rounded-full opacity-75 ${
              isOffHours ? "bg-tomato9" : "bg-jade9"
            }`}
          />
          <span
            className={`relative inline-flex rounded-full ${sizeClasses.dot} ${isOffHours ? "bg-tomato9" : "bg-jade9"}`}
          />
        </span>
      </div>

      <div className={`flex items-center gap-2 overflow-visible pt-0.5 ${shouldShowTime ? "relative" : ""}`}>
        <span
          className={`${sizeClasses.text} fw-500 c-base12 transition-all duration-500`}
          style={{
            transform: shouldShowTime && isHovered ? "translateY(-100%)" : "translateY(0)",
            opacity: shouldShowTime && isHovered ? 0 : 1,
          }}
        >
          {compactShowTimeOnly
            ? `${currentTime} ${timeZoneLabel}`
            : compactShowCityTime
            ? `${cityCode ?? city} • ${currentTime} ${timeZoneLabel}`
            : isCompact
            ? cityCode ?? city
            : `${city}, ${country}`}
        </span>

        {shouldShowTime && (
          <span
            className={`absolute ${timeOffsetClass} ${sizeClasses.text} fw-500 c-base12 transition-all duration-500 whitespace-nowrap`}
            style={{
              transform: isHovered ? "translateY(-0.01em)" : "translateY(1.4em)",
              opacity: isHovered ? 1 : 0,
            }}
          >
            {currentTime} {timeZoneLabel}
          </span>
        )}
      </div>

      {showArrow && (
        <svg
          className={`${sizeClasses.arrow} c-base11 transition-all duration-300`}
          style={{
            transform: isHovered ? "translateX(2px) rotate(-45deg)" : "translateX(0) rotate(0)",
            opacity: isHovered ? 1 : 0.5,
          }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
        </svg>
      )}
    </button>
  );
}
