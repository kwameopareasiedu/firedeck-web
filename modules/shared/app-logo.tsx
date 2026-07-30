import React, { ImgHTMLAttributes } from "react";
import FiredeckIconImg from "@/shared/assets/firedeck-icon.svg";
import FiredeckIconWhiteImg from "@/shared/assets/firedeck-icon-white.svg";
import FiredeckAsciiImg from "@/shared/assets/firedeck-ascii.png";
import FiredeckAsciiWhiteImg from "@/shared/assets/firedeck-ascii-white.png";
import { cn } from "polymorphui/utils";
import { useDarkMode } from "@/shared/hooks/use-dark-mode.ts";

export function AppLogo({ className, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const darkMode = useDarkMode();

  return (
    <>
      <img
        {...rest}
        src={!darkMode ? FiredeckIconImg : FiredeckIconWhiteImg}
        className={cn("size-full md:hidden object-contain", className)}
        alt="Firedeck Icon"
        data-type="mobile"
      />

      <img
        {...rest}
        src={!darkMode ? FiredeckAsciiImg : FiredeckAsciiWhiteImg}
        className={cn("hidden md:block size-full object-contain", className)}
        alt="Firedeck ASCII"
        data-type="desktop"
      />
    </>
  );
}
