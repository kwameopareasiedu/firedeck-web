import React, { type ReactNode, StrictMode } from "react";

export default function RootBuilder(appRouter: ReactNode) {
  return <StrictMode>{appRouter}</StrictMode>;
}
