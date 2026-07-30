import React from "react";
import { HeaderAnchor } from "@/shared/components/header-anchor.tsx";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { MainRoute } from "@/client-sdk/main.ts";
import { Title } from "@/shared/components/title.tsx";

export default function PhilosophyPage() {
  return (
    <div className="space-y-4">
      <Title>Philosophy</Title>

      <HeaderAnchor as="h1" href="#philosophy">
        Philosophy
      </HeaderAnchor>

      <HeaderAnchor as="h2" href="#overview">
        Overview
      </HeaderAnchor>

      <p>
        Firedeck is an opinionated, batteries-included application <strong>compiler</strong> for
        Firebase-backed React SPAs. It allows you to write your application logic in modules and at
        compile-time, transforms your modules into a{" "}
        <a href="https://turborepo.dev" target="_blank" rel="noreferrer noopener">
          Turbo
        </a>{" "}
        monorepo runtime, which you can run, build and deploy to{" "}
        <a href="https://firebase.google.com" target="_blank" rel="noreferrer noopener">
          Firebase
        </a>
        .
      </p>

      <p>
        As mentioned earlier, Firedeck is an <strong>application compiler</strong> and not another
        &quot;<i>React framework</i>&quot; or a &quot;<i>Next.js killer</i>&quot;. It composes
        existing established tools and technologies you probably already know and love in a
        cohesive, predicatable manner to create a fullstack foundation for your application logic.
      </p>

      <HeaderAnchor as="h2" href="#tools">
        Tools &amp; Technologies
      </HeaderAnchor>

      <p>Below are the list of tools that Firedeck combines together during compilation:</p>

      <ul>
        <li>
          <a href="https://turborepo.dev" target="_blank" rel="noreferrer noopener">
            Turbo
          </a>{" "}
          for runtime monorepo orchestration.
        </li>

        <li>
          <a href="https://vite.dev" target="_blank" rel="noreferrer noopener">
            Vite
          </a>{" "}
          +{" "}
          <a href="https://react.dev" target="_blank" rel="noreferrer noopener">
            React
          </a>{" "}
          for frontend application tooling.
        </li>

        <li>
          <a href="https://reactrouter.com" target="_blank" rel="noreferrer noopener">
            React Router
          </a>{" "}
          for the auto-generated frontend router.
        </li>

        <li>
          <a href="https://firebase.google.com" target="_blank" rel="noreferrer noopener">
            Firebase Cloud Functions
          </a>{" "}
          for backend API and trigger functions.
        </li>
      </ul>

      <HeaderAnchor as="h2" href="#audience">
        Who Is Firedeck For?
      </HeaderAnchor>

      <p>
        Firedeck is opinionated and isn&apos;t meant for every fullstack developer. Firedeck is
        ideal for projects that prefer:
      </p>

      <ul>
        <li>
          React, Vite, React Router (<i>Vue, Solid coming soon</i>)
        </li>
        <li>Deploying to Google Firebase</li>
        <li>Directory based routing (Similar to Next.js)</li>
        <li>No SSR complexity</li>
      </ul>

      <p>If your project preferences align with all of the above, welcome aboard 🤝.</p>

      <GuideNavigator
        prev={{ label: "Getting Started", path: MainRoute.GUIDE_PAGE }}
        next={{ label: "Project Structure", path: MainRoute.PROJECT_STRUCTURE_PAGE }}
      />
    </div>
  );
}
