import React, { ReactNode } from "react";
import { cn } from "polymorphui/utils";

interface HeaderAnchorProps {
  as: "h1" | "h2" | "h3" | "h4";
  href: string;
  className?: string;
  children: ReactNode;
}

export function HeaderAnchor({ as, href, className, children }: HeaderAnchorProps) {
  const Component = as;

  return (
    <div className={className}>
      <Component className="inline-block w-auto relative group hover:pl-6 transition-all">
        <a
          className={cn(
            "header-anchor absolute left-0 top-1/2 -translate-y-1/2 text-slate-600 opacity-0 pointer-events-none transition-opacity",
            "group-hover:opacity-100 group-hover:pointer-events-auto",
          )}
          href={href}>
          #
        </a>

        {children}
      </Component>
    </div>
  );
}
