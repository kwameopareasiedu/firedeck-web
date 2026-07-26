import React, { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";

interface ParentScrollManagerProps {
  smoothScroll?: boolean;
}

export function ParentScrollManager({ smoothScroll }: ParentScrollManagerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (ref.current) {
      const parent = ref.current.parentElement;
      parent?.scrollTo({ top: 0, behavior: smoothScroll ? "smooth" : "instant" });
    }
  }, [pathname, smoothScroll]);

  useLayoutEffect(() => {
    if (hash && ref.current) {
      const parent = ref.current.parentElement;

      if (parent) {
        const targetAnchor = parent.querySelector(`[href="${hash}"]`);
        targetAnchor?.scrollIntoView({
          behavior: smoothScroll ? "smooth" : "instant",
        });
      }
    }
  }, [hash, smoothScroll]);

  return <div ref={ref} hidden />;
}
