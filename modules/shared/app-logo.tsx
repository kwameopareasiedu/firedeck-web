import React, { ImgHTMLAttributes } from "react";
import FiredeckIconImg from "@/shared/assets/firedeck-icon.svg";
import FiredeckIconWhiteImg from "@/shared/assets/firedeck-icon-white.svg";
import FiredeckAsciiImg from "@/shared/assets/firedeck-ascii.png";
import FiredeckAsciiWhiteImg from "@/shared/assets/firedeck-ascii-white.png";
import { cn } from "polymorphui/utils";

export function AppLogo({ className, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <>
      <img
        {...rest}
        src={FiredeckIconImg}
        className={cn("dark:hidden size-full md:hidden object-contain", className)}
        alt="Firedeck Icon"
        data-type="mobile"
      />
      <img
        {...rest}
        src={FiredeckIconWhiteImg}
        className={cn("hidden dark:max-md:block size-full md:hidden object-contain", className)}
        alt="Firedeck Icon (White)"
        data-type="mobile-dark"
      />

      <img
        {...rest}
        src={FiredeckAsciiImg}
        className={cn("hidden dark:hidden md:block size-full object-contain", className)}
        alt="Firedeck ASCII"
        data-type="desktop"
      />
      <img
        {...rest}
        src={FiredeckAsciiWhiteImg}
        className={cn("hidden dark:md:block size-full object-contain", className)}
        alt="Firedeck ASCII (White)"
        data-type="desktop-dark"
      />
    </>
  );
}
