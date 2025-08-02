import React, { useEffect, useRef, useState } from "react";

const NAVIGATION_MENUS = [
  "Fashion",
  "Motors",
  "Collectibles",
  "Home",
  "Garden",
  "Toys",
  "Electronics",
  "Pet",
  "Baby",
  "Video Games",
  "Office",
  "Cameras",
  "Crafts",
  "Food",
];

const VISIBLE_COUNT = 10;
const CENTER_INDEX = Math.floor(VISIBLE_COUNT / 2.5);

interface MenuItemProps {
  label: string;
  variant?: "default" | "below-semi-active" | "semi-active" | "active";
}
const MenuItem = ({ label, variant = "default" }: MenuItemProps) => {
  const [test, setTest] = useState(false);
  return (
    <div
      className={`text-5xl font-bold transition-all duration-300 ease-in-out ${
        test && "translate-y-10"
      }
        ${variant === "default" && "opacity-20"}
        ${variant === "below-semi-active" && "opacity-30"}
        ${variant === "semi-active" && "opacity-50"}
        ${variant === "active" && "opacity-100"}
      `}
      onClick={() => setTest(!test)}
    >
      {label}
    </div>
  );
};

const ScrollNavigator: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [navSelectedIndex, setNavSelectedIndex] = useState(3);
  const isScrolling = useRef(false); // throttle lock
  const touchStartY = useRef<number | null>(null);

  const getWrappedIndex = (index: number) => {
    const len = NAVIGATION_MENUS.length;
    return ((index % len) + len) % len;
  };

  const getRenderedMenu = (centerIndex: number) => {
    const start = centerIndex - CENTER_INDEX;
    return Array.from({ length: VISIBLE_COUNT }, (_, i) => {
      const idx = getWrappedIndex(start + i);
      return NAVIGATION_MENUS[idx];
    });
  };

  const findCurrentVariant = (
    displayIndex: number
  ): MenuItemProps["variant"] => {
    const relative = displayIndex - CENTER_INDEX;
    if (relative === 0) return "active";
    if (Math.abs(relative) === 1) return "semi-active";
    if (relative === 2) return "below-semi-active";
    return "default";
  };

  const throttleScroll = (direction: "up" | "down") => {
    if (isScrolling.current) return;
    isScrolling.current = true;

    setNavSelectedIndex((prev) => prev + (direction === "down" ? 1 : -1));

    setTimeout(() => {
      isScrolling.current = false;
    }, 200);
  };

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) {
        throttleScroll("down");
      } else if (event.deltaY < 0) {
        throttleScroll("up");
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0].clientY;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartY.current === null) return;

      const touchEndY = event.changedTouches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;

      if (Math.abs(deltaY) > 30) {
        throttleScroll(deltaY > 0 ? "down" : "up");
      }

      touchStartY.current = null;
    };

    const node = containerRef.current;
    if (!node) return;

    window.addEventListener("wheel", handleWheel, { passive: false });
    node.addEventListener("touchstart", handleTouchStart, { passive: true });
    node.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      node.removeEventListener("touchstart", handleTouchStart);
      node.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const renderedNavbar = getRenderedMenu(navSelectedIndex);

  return (
    <div className="flex flex-col gap-2" ref={containerRef}>
      {renderedNavbar.map((label, idx) => (
        <MenuItem
          key={`${label}-${idx}`}
          label={label}
          variant={findCurrentVariant(idx)}
        />
      ))}
    </div>
  );
};

export default ScrollNavigator;
