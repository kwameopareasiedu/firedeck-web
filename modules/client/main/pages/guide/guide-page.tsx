import React, { useState } from "react";
import { HeaderAnchor } from "@/shared/components/header-anchor.tsx";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { MainRoute } from "@/client-sdk/main";
import { CommandVariantTabs } from "@/shared/components/command-variant-tabs.tsx";
import FiredeckPreviewImg from "@/client/main/assets/firedeck-preview.png";
import FiredeckCliHelpImg from "@/client/main/assets/firedeck-cli-help.png";
import FirebaseCreateProjectImg from "@/client/main/assets/firebase-create-project.png";
import FiredeckProjectDeployedImg from "@/client/main/assets/firedeck-project-deployed.png";
import { Title } from "@/shared/components/title.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { Tooltip } from "polymorphui/tooltip";
import { FaLinux, FaWindows } from "react-icons/fa6";
import { SiMacos } from "react-icons/si";

const FIREDECK_DEPLOY_CONFIG = `import { defineConfig } from "firedeck";

export default defineConfig({
  packageManager: {
    name: "yarn",
    version: "1.22.22",
  },
  firebase: {
    projects: {
      default: ["myawesomeproject-5aaca", ""],
    },
  },
});
`;

export default function GuidePage() {
  const [activeCodeVariantId, setActiveCodeVariantId] = useState("npm");

  return (
    <div className="space-y-4">
      <Title>Getting Started</Title>

      <div className="flex items-center gap-1 md:gap-2">
        <HeaderAnchor as="h1" className="flex-1" href="#getting-started">
          <span>Getting Started</span>
        </HeaderAnchor>

        <Tooltip description="Linux">
          <FaLinux />
        </Tooltip>

        <Tooltip description="Windows">
          <FaWindows />
        </Tooltip>

        <Tooltip description="Mac OS">
          <SiMacos className="text-4xl" />
        </Tooltip>
      </div>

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

      <div className="w-full md:max-w-3/4">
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

      <p>1. Create a new project in your Firebase console. Take note of your project id.</p>

      <div className="w-full md:max-w-3/4">
        <img
          src={FirebaseCreateProjectImg}
          className="size-full object-contain"
          alt="New Firebase Project"
        />
      </div>

      <p>
        2. Register your firebase project id with an alias in the{" "}
        <code className="inline-code">firedeck.config.ts</code> file at the root of your project. In
        this example, our alias is <code className="inline-code">default</code>.
      </p>

      <CodeBlock code={FIREDECK_DEPLOY_CONFIG} />

      <p>3. Deploy your Firedeck project to Firebase using the command:</p>

      <CommandVariantTabs
        activeId=""
        variants={[{ id: "", label: "Terminal", code: "firedeck deploy --alias default" }]}
        onChangeTab={() => {}}
      />

      <p>
        This deploys the built Vite applications to Firebase hosting and the built backend functions
        to Firebase cloud functions.
      </p>

      <p>After a successful deployment, you should see this message in your console:</p>

      <div className="w-full md:max-w-3/4">
        <img
          src={FiredeckProjectDeployedImg}
          className="size-full object-contain"
          alt="Firedeck Project Deployed"
        />
      </div>

      <GuideNavigator next={{ label: "Philosophy", path: MainRoute.PHILOSOPHY_PAGE }} />
    </div>
  );
}
