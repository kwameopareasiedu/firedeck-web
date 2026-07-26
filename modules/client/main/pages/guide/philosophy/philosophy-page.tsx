import React from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { MainRoute } from "@/client-sdk/main.ts";
import { FileTreeItem } from "@/shared/components/file-tree-item.tsx";
import { Table, TableRow } from "polymorphui/table";
import { Link } from "react-router";
import { MdAltRoute } from "react-icons/md";
import { SiTailwindcss } from "react-icons/si";
import { IoIosCode } from "react-icons/io";
import { AiOutlineGlobal } from "react-icons/ai";
import { TbMathFunction } from "react-icons/tb";

const MODULE_TYPES = [
  [
    "Client",
    "Frontend related code which compiles to a React+Vite application and deploys to Firebase hosting",
  ],
  [
    "Backend",
    "Backend related code which compiles to a Firebase functions application and deploys to Firebase functions",
  ],
] as const;

const CLIENT_MODULE_FEATURE_LINKS = [
  {
    icon: <MdAltRoute className="size-6" />,
    path: MainRoute.DIRECTORY_BASED_ROUTING_PAGE,
    label: "Directory Based Routing",
  },
  {
    icon: <SiTailwindcss className="size-6" />,
    path: MainRoute.TAILWIND_CONFIGURATION_PAGE,
    label: "Tailwind Configuration",
  },
  {
    icon: <IoIosCode className="size-6" />,
    path: MainRoute.ROOT_BUILDER_PAGE,
    label: "Root Builder",
  },
  {
    icon: <AiOutlineGlobal className="size-6" />,
    path: MainRoute.PUBLIC_DIRECTORY_SUPPORT_PAGE,
    label: "Public Directory Support",
  },
];

const BACKEND_MODULE_FEATURE_LINKS = [
  {
    icon: <TbMathFunction className="size-6" />,
    path: MainRoute.BACKEND_FUNCTIONS_PAGE,
    label: "Backend Functions",
  },
];

export default function PhilosophyPage() {
  return (
    <div className="space-y-4">
      <HeaderAnchor as="h1" href="#philosophy">
        Philosophy
      </HeaderAnchor>

      <HeaderAnchor as="h2" href="#overview">
        Overview
      </HeaderAnchor>

      <p>
        Firedeck is an opinionated, batteries-included application <strong>compiler</strong> for
        Firebase-backed React SPAs. It allows you write your application logic in modules and at
        compile-time, compiles your modules into a{" "}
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
        &quot;<i>React framework</i>&quot; or a &quot;<i>Next.js killer</i>&quot;. It combines
        existing tools and technologies you probably already know and love in a cohesive,
        predicatable way to for a fullstack platform for your application logic.
      </p>

      <HeaderAnchor as="h2" href="#tools">
        Tools &amp; Technologies
      </HeaderAnchor>

      <p>Below are the list of tools that Firedeck combines together during compilation:</p>

      <ul className="list-disc pl-4">
        <li>
          <a href="https://turborepo.dev" target="_blank" rel="noreferrer noopener">
            Turbo
          </a>{" "}
          for runtime monorepo orchestration
        </li>

        <li>
          <a href="https://vite.dev" target="_blank" rel="noreferrer noopener">
            Vite
          </a>{" "}
          +{" "}
          <a href="https://react.dev" target="_blank" rel="noreferrer noopener">
            React
          </a>{" "}
          for frontend application tooling
        </li>

        <li>
          <a href="https://reactrouter.com" target="_blank" rel="noreferrer noopener">
            React Router
          </a>{" "}
          for the auto-generated frontend router
        </li>

        <li>
          <a href="https://firebase.google.com" target="_blank" rel="noreferrer noopener">
            Firebase Cloud Functions
          </a>{" "}
          for backend API and trigger functions
        </li>
      </ul>

      <HeaderAnchor as="h2" href="#audience">
        Who Is Firedeck For?
      </HeaderAnchor>

      <p>
        Firedeck is opinionated and isn&apos;t meant for every React developer. Firedeck is ideal
        for projects that use:
      </p>

      <ul className="list-disc pl-4">
        <li>React, Vite, React Router</li>
        <li>Firebase Cloud Functions, Firebase Hosting</li>
        <li>Directory based routing (Similar to Next.js)</li>
        <li>No SSR complexity</li>
      </ul>

      <p>If your project adopts all of these tools and technologies, welcome aboard 🤝.</p>

      <HeaderAnchor as="h2" href="#project-structure">
        Project Structure
      </HeaderAnchor>

      <p>Firedeck uses a very simple project structure:</p>

      <FileTreeItem
        label="<project-root>"
        className="!p-4 block border border-slate-500 rounded-lg overflow-auto"
        directory>
        <FileTreeItem
          label="firedeck"
          description="Generated Firedeck workspace directory"
          className="text-slate-400"
          directory>
          <FileTreeItem label="client-sdk" description="Generated client SDK directory" directory />
          <FileTreeItem label="runtime" description="Generated Turbo runtime directory" directory />
        </FileTreeItem>

        <FileTreeItem label="modules" directory>
          <FileTreeItem label="backend" description="Your backend modules directory" directory />
          <FileTreeItem label="client" description="Your frontend modules directory" directory />
          <FileTreeItem label="shared" description="Shared code across other modules" directory />
        </FileTreeItem>

        <FileTreeItem label=".gitignore" description="Ignore file list for Git" />
        <FileTreeItem label=".prettierrc" description="Configuration file for Prettier formatter" />
        <FileTreeItem label="eslint.config.js" description="Configuration file for ESlint linter" />
        <FileTreeItem
          label="firedeck.config.ts"
          description="Configuration file for Firedeck compiler"
        />
        <FileTreeItem label="package.json" description="Configuration file for package managers" />
        <FileTreeItem label="tsconfig.json" description="Configuration file for Typescript" />
      </FileTreeItem>

      <HeaderAnchor as="h2" href="#modules">
        Modules
      </HeaderAnchor>

      <p>
        Firedeck is based on the concept of <strong>modules</strong>, which are simply directories
        representing different parts of your application structure.
      </p>

      <Table
        columns={[
          { id: "type", label: "Module Type", visible: true },
          { id: "description", label: "Description", visible: true },
        ]}>
        {MODULE_TYPES.map(([label, description], idx) => (
          <TableRow
            key={idx}
            cells={[
              { id: "type", render: () => <code className="text-white inline-code">{label}</code> },
              { id: "description", render: () => <p className="text-white">{description}</p> },
            ]}
          />
        ))}
      </Table>

      <HeaderAnchor as="h2" href="#client-modules">
        Client Modules
      </HeaderAnchor>

      <p>
        Client modules represent a frontend component within your application and are compiled to
        fully configured React+Vite applications.
      </p>

      <p>
        Client modules live under <code className="inline-code">modules/client</code> and have the
        following directory structure:
      </p>

      <FileTreeItem
        label="<project-root>"
        className="!p-4 block border border-slate-500 rounded-lg overflow-auto"
        directory>
        <FileTreeItem label="modules" directory>
          <FileTreeItem label="client" directory>
            <FileTreeItem label="<client-module>" directory>
              <FileTreeItem
                label="pages"
                description="Contains component files which make up the compiled React+Vite application"
                directory
              />
              <FileTreeItem
                label="public"
                description="Public directory of the compiled React+Vite application"
                directory
              />

              <FileTreeItem
                label="index.tsx"
                description="The entry point into the React+Vite application"
              />
              <FileTreeItem
                label="index.css"
                description="Tailwind 4 powered stylesheet of the React+Vite application"
              />
              <FileTreeItem
                label="root.tsx"
                description="The root builder of the React+Vite application"
              />
            </FileTreeItem>
          </FileTreeItem>
        </FileTreeItem>
      </FileTreeItem>

      <HeaderAnchor as="h3" href="#client-module-features">
        Features
      </HeaderAnchor>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {CLIENT_MODULE_FEATURE_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="flex flex-col items-center justify-center gap-2 border border-slate-500 rounded-lg px-4 py-4 text-center md:py-8">
            {link.icon} {link.label}
          </Link>
        ))}
      </div>

      <HeaderAnchor as="h2" href="#backend-modules">
        Backend Modules
      </HeaderAnchor>

      <p>
        Backend modules represent a backend component within your application and are compiled to
        standalone Firebase function applications.
      </p>

      <p>
        Backend modules live under <code className="inline-code">modules/backend</code> and have the
        following directory structure:
      </p>

      <FileTreeItem
        label="<project-root>"
        className="!p-4 block border border-slate-500 rounded-lg overflow-auto"
        directory>
        <FileTreeItem label="modules" directory>
          <FileTreeItem label="backend" directory>
            <FileTreeItem label="<backend-module>" directory>
              <FileTreeItem
                label="functions"
                description="Contains function files which make up the compiled Firebase functions application"
                directory
              />
            </FileTreeItem>
          </FileTreeItem>
        </FileTreeItem>
      </FileTreeItem>

      <HeaderAnchor as="h3" href="#backend-module-features">
        Features
      </HeaderAnchor>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {BACKEND_MODULE_FEATURE_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="flex flex-col items-center justify-center gap-2 border border-slate-500 rounded-lg px-4 py-4 text-center md:py-8">
            {link.icon} {link.label}
          </Link>
        ))}
      </div>

      <GuideNavigator
        prev={{ label: "Getting Started", path: MainRoute.GUIDE_PAGE }}
        next={{ label: "Features", path: MainRoute.FEATURES_PAGE }}
      />
    </div>
  );
}
