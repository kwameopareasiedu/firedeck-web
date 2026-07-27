import React, { useState } from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { MainRoute } from "@/client-sdk/main";
import { CommandVariantTabs } from "@/shared/components/command-variant-tabs.tsx";
import FiredeckPreviewImg from "@/client/main/assets/firedeck-preview.png";
import FiredeckCliHelpImg from "@/client/main/assets/firedeck-cli-help.png";
import { Title } from "@/shared/components/title.tsx";

export default function GuidePage() {
  const [activeCodeVariantId, setActiveCodeVariantId] = useState("npm");

  return (
    <div className="space-y-4">
      <Title>Getting Started</Title>

      <HeaderAnchor as="h1" href="#getting-started">
        Getting Started
      </HeaderAnchor>

      <HeaderAnchor as="h2" href="#installation">
        Installation
      </HeaderAnchor>

      <p>
        Firedeck is a CLI application meant to be installed globally via your preferred package
        manager.
      </p>

      <CommandVariantTabs
        activeId={activeCodeVariantId}
        variants={[
          { id: "npm", label: "NPM", code: "npm i -g firedeck-cli" },
          { id: "yarn", label: "Yarn", code: "yarn add --global firedeck-cli" },
        ]}
        onChangeTab={setActiveCodeVariantId}
      />

      <div className="w-full md:max-w-1/2">
        <img
          src={FiredeckCliHelpImg}
          className="size-full object-contain"
          alt="Firedeck CLI Help"
        />
      </div>

      <HeaderAnchor as="h2" href="#create-project">
        Create Project
      </HeaderAnchor>

      <p>Create a new project using the command below:</p>

      <CommandVariantTabs
        activeId=""
        variants={[{ id: "", label: "Terminal", code: "firedeck init <dir>" }]}
        onChangeTab={() => {}}
      />

      <p>
        This launches a wizard where you enter your project name, description, version, author and
        select your package manager, then you then install the dependencies.
      </p>

      <HeaderAnchor as="h2" href="#run-dev-server">
        Run Dev Server
      </HeaderAnchor>

      <p>Start the Firedeck dev server using the command:</p>

      <CommandVariantTabs
        activeId=""
        variants={[{ id: "", label: "Terminal", code: "firedeck run" }]}
        onChangeTab={() => {}}
      />

      <p>
        This launches a file watcher service and dev process which runs the{" "}
        <a href="https://turborepo.dev" target="_blank" rel="noreferrer noopener">
          Turbo
        </a>{" "}
        runtime which starts the Vite frontend applications and Firebase emulator.
      </p>

      <p>
        That&apos;s it! Your Firedeck project is live with a{" "}
        <code className="inline-code">main</code> frontend application available on port 5176.
      </p>

      <div className="w-full md:max-w-3/4 border border-slate-600 rounded-lg overflow-hidden">
        <img src={FiredeckPreviewImg} className="size-full object-contain" alt="Firedeck Preview" />
      </div>

      <HeaderAnchor as="h2" href="#build-project">
        Build Project
      </HeaderAnchor>

      <p>Build your Firedeck project using the command:</p>

      <CommandVariantTabs
        activeId=""
        variants={[{ id: "", label: "Terminal", code: "firedeck build" }]}
        onChangeTab={() => {}}
      />

      <p>
        This builds all the client modules via Vite and the Firebase cloud functions via Rollup.
      </p>

      <HeaderAnchor as="h2" href="#deploy-project-to-firebase">
        Deploy Project To Firebase
      </HeaderAnchor>

      <p>Deploy your Firedeck project to Firebase using the command:</p>

      <CommandVariantTabs
        activeId=""
        variants={[{ id: "", label: "Terminal", code: "firedeck deploy --alias <project-alias>" }]}
        onChangeTab={() => {}}
      />

      <p>
        This deploys the built Vite applications to Firebase hosting and the built backend functions
        to Firebase cloud functions.
      </p>

      <GuideNavigator next={{ label: "Philosophy", path: MainRoute.PHILOSOPHY_PAGE }} />
    </div>
  );
}
