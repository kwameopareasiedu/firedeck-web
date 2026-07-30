import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { Title } from "@/shared/components/title.tsx";
import { HeaderAnchor } from "@/shared/components/header-anchor.tsx";

export default function CliReferencePage() {
  return (
    <div className="space-y-4">
      <Title>CLI Reference</Title>

      <HeaderAnchor as="h1" href="#cli-reference">
        CLI Reference
      </HeaderAnchor>

      <HeaderAnchor as="h2" className="inline-code" href="#init">
        <span className="font-mono">firedeck init [options] &lt;rootDir&gt;</span>
      </HeaderAnchor>

      <p>Initializes a Firedeck project</p>

      <HeaderAnchor as="h3" href="#init-options">
        Options
      </HeaderAnchor>

      <ul>
        <li>
          <code className="inline-code">--update</code> Update config files only
        </li>
      </ul>

      <HeaderAnchor as="h2" className="inline-code" href="#create-module">
        <span className="font-mono">firedeck module [options] &lt;moduleName&gt;</span>
      </HeaderAnchor>

      <p>Adds a new module to a Firedeck project</p>

      <HeaderAnchor as="h3" href="#create-module-options">
        Options
      </HeaderAnchor>

      <ul>
        <li>
          <code className="inline-code">--client</code> create a client module
        </li>
        <li>
          <code className="inline-code">--backend</code> create a backend module
        </li>
      </ul>

      <HeaderAnchor as="h2" className="inline-code" href="#compile">
        <span className="font-mono">firedeck compile [options]</span>
      </HeaderAnchor>

      <p>Compiles the Firedeck runtime</p>

      <HeaderAnchor as="h3" href="#compile-options">
        Options
      </HeaderAnchor>

      <ul>
        <li>
          <code className="inline-code">--mode</code> project mode to compile for [&apos;
          <code className="inline-code">dev</code>&apos;, &apos;
          <code className="inline-code">build</code>&apos;]
        </li>
        <li>
          <code className="inline-code">--alias &lt;alias&gt;</code> firebase alias to compile for
        </li>
      </ul>

      <HeaderAnchor as="h2" className="inline-code" href="#run">
        <span className="font-mono">firedeck run [options]</span>
      </HeaderAnchor>

      <p>Starts the Firedeck runtime</p>

      <HeaderAnchor as="h3" href="#run-options">
        Options
      </HeaderAnchor>

      <ul>
        <li>
          <code className="inline-code">--alias &lt;alias&gt;</code> firebase alias to run on
        </li>
      </ul>

      <HeaderAnchor as="h2" className="inline-code" href="#build">
        <span className="font-mono">firedeck build [options]</span>
      </HeaderAnchor>

      <p>Builds all modules for deployment</p>

      <HeaderAnchor as="h3" href="#build-options">
        Options
      </HeaderAnchor>

      <ul>
        <li>
          <code className="inline-code">--alias &lt;alias&gt;</code> firebase alias to build for
        </li>
      </ul>

      <HeaderAnchor as="h2" className="inline-code" href="#deploy">
        <span className="font-mono">firedeck deploy [options]</span>
      </HeaderAnchor>

      <p>Deploys modules to a Firebase project</p>

      <HeaderAnchor as="h3" href="#deploy-options">
        Options
      </HeaderAnchor>

      <ul>
        <li>
          <code className="inline-code">--alias &lt;alias&gt;</code> firebase alias to deploy to
        </li>
        <li>
          <code className="inline-code">--functions-batch-size &lt;fnBatchSize&gt;</code> number of
          cloud functions to deploy in a batch
        </li>
        <li>
          <code className="inline-code">--no-build</code> skip project build{" "}
          <span className="text-yellow-300">(⚠: may deploy stale project)</span>
        </li>
        <li>
          <code className="inline-code">--dry-run</code> validate and build project without actually
          deploying to firebase
        </li>
      </ul>

      <GuideNavigator
        prev={{ label: "Deployment", path: MainRoute.DEPLOYMENT_PAGE }}
        next={{ label: "Directory Based Routing", path: MainRoute.DIRECTORY_BASED_ROUTING_PAGE }}
      />
    </div>
  );
}
