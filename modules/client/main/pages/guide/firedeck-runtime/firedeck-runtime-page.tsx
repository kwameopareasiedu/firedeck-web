import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { Title } from "@/shared/components/title.tsx";

export default function FiredeckRuntimePage() {
  return (
    <div className="space-y-4">
      <Title>Firedeck Runtime</Title>

      <HeaderAnchor as="h1" href="#firedeck-runtime">
        Firedeck Runtime
      </HeaderAnchor>

      <p>
        When <code className="inline-code">firedeck compile</code>,{" "}
        <code className="inline-code">firedeck run</code> or{" "}
        <code className="inline-code">firedeck build</code> is invoked, Firedeck compiles the
        <code className="inline-code">modules</code> directory into a full runtime.
      </p>

      <p>
        The runtime is a{" "}
        <a href="https://turborepo.dev/" target="_blank" rel="noreferrer noopener">
          Turbo
        </a>{" "}
        monorepo which lives at <code className="inline-code">firedeck/runtime</code> and contains{" "}
        <a href="https://react.dev/" target="_blank" rel="noreferrer noopener">
          React
        </a>
        +
        <a href="https://vite.dev/" target="_blank" rel="noreferrer noopener">
          Vite
        </a>{" "}
        applications for each client module, and a single{" "}
        <a
          href="https://firebase.google.com/docs/functions"
          target="_blank"
          rel="noreferrer noopener">
          Firebase cloud functions app
        </a>{" "}
        for all backend modules.
      </p>

      <HeaderAnchor as="h2" href="#important-notes">
        ⚡ Important Notes
      </HeaderAnchor>

      <ul>
        <li>
          The runtime application is managed by the Firedeck compiler, so you don&apos;t need to
          worry about it.{" "}
          <strong>Any manual changes to the runtime directory will be overwritten</strong>.
        </li>
      </ul>

      <GuideNavigator
        prev={{ label: "Environment Variables", path: MainRoute.ENVIRONMENT_VARIABLES_PAGE }}
        next={{ label: "Client SDK", path: MainRoute.CLIENT_SDK_PAGE }}
      />
    </div>
  );
}
