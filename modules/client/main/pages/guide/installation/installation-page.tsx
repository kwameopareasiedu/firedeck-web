import React, { useState } from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { CodeVariantTabs } from "@/shared/components/code-variant-tabs.tsx";
import FiredeckCliHelp from "@/client/main/assets/firedeck-cli-help.png";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { MainRoute } from "@/client-sdk/main.ts";

export default function InstallationPage() {
  const [activeCodeVariantId, setActiveCodeVariantId] = useState("npm");

  return (
    <div className="container space-y-4">
      <HeaderAnchor as="h1" href="#installation">
        Installation
      </HeaderAnchor>

      <p>
        Firedeck is a CLI application meant to be installed globally via your preferred package
        manager.
      </p>

      <CodeVariantTabs
        activeId={activeCodeVariantId}
        variants={[
          { id: "npm", label: "NPM", code: "npm i -g firedeck-cli" },
          { id: "yarn", label: "Yarn", code: "yarn add --global firedeck-cli" },
        ]}
        onChangeTab={setActiveCodeVariantId}
      />

      <p>
        After installation, run{" "}
        <code className="text-sm bg-slate-800 px-1 py-0.5 rounded">firedeck</code> in your terminal.
        You see the image below, meaning Firedeck is installed and ready to go.
      </p>

      <div className="w-full md:max-w-1/2">
        <img src={FiredeckCliHelp} className="size-full object-contain" alt="Firedeck CLI Help" />
      </div>

      <GuideNavigator
        prev={{
          label: "Getting Started",
          path: MainRoute.GUIDE_PAGE,
        }}
        next={{
          label: "Features",
          path: "",
        }}
      />
    </div>
  );
}
