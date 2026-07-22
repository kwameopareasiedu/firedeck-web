import React, { type ReactNode, StrictMode } from "react";
import { PolymorphUiProvider } from "polymorphui/polymorphui-provider";
import { polymorphConfig } from "@/client/main/config/polymorph.ts";

export default function RootBuilder(appRouter: ReactNode) {
  return (
    <StrictMode>
      <PolymorphUiProvider config={polymorphConfig}>{appRouter}</PolymorphUiProvider>
    </StrictMode>
  );
}
