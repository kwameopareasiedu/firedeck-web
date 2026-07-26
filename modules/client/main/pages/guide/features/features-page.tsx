import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";

export default function FeaturesPage() {
  return (
    <div className="space-y-4">
      <HeaderAnchor as="h1" href="#features">
        Features
      </HeaderAnchor>

      <HeaderAnchor as="h2" href="#overview">
        Overview
      </HeaderAnchor>

      <GuideNavigator
        prev={{ label: "Philosophy", path: MainRoute.PHILOSOPHY_PAGE }}
        next={{ label: "CLI Reference", path: MainRoute.CLI_PAGE }}
      />
    </div>
  );
}
