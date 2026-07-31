import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { HeaderAnchor } from "@/shared/components/header-anchor.tsx";
import { FileTreeItem } from "@/shared/components/file-tree-item.tsx";
import { Table, TableRow } from "polymorphui/table";
import { Link } from "react-router";
import { MdAltRoute } from "react-icons/md";
import { SiTailwindcss } from "react-icons/si";
import { IoIosCode } from "react-icons/io";
import { AiOutlineGlobal } from "react-icons/ai";
import { TbMathFunction } from "react-icons/tb";
import { Title } from "@/shared/components/title.tsx";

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
    label: "TailwindCSS 4 Configuration",
  },
  {
    icon: <IoIosCode className="size-6" />,
    path: MainRoute.APP_ROOT_CUSTOMIZATION_PAGE,
    label: "App Root Customization",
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

export default function ModulesPage() {
  return (
    <div className="space-y-4">
      <Title>Modules</Title>

      <HeaderAnchor as="h1" href="#modules">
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
              {
                id: "type",
                render: () => (
                  <code className="text-black dark:text-white inline-code">{label}</code>
                ),
              },
              {
                id: "description",
                render: () => <p className="text-black dark:text-white">{description}</p>,
              },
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
                label="index.html"
                description="The entry point into the Vite application"
              />
              <FileTreeItem
                label="index.css"
                description="Tailwind 4 powered stylesheet of the React+Vite application"
              />
              <FileTreeItem
                label="index.tsx"
                description="The entry point into the React application"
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
        prev={{ label: "Project Structure", path: MainRoute.PROJECT_STRUCTURE_PAGE }}
        next={{ label: "Environment Variables", path: MainRoute.ENVIRONMENT_VARIABLES_PAGE }}
      />
    </div>
  );
}
