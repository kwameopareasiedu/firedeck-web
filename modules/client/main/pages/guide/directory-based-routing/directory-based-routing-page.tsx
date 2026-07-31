import React from "react";
import { HeaderAnchor } from "@/shared/components/header-anchor.tsx";
import { FileTreeItem } from "@/shared/components/file-tree-item.tsx";
import { Table, TableRow } from "polymorphui/table";
import { BreadcrumbItem, Breadcrumbs } from "polymorphui/breadcrumbs";
import { Link } from "react-router";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { Title } from "@/shared/components/title.tsx";

const CLIENT_MODULE_FILE_PATTERNS = [
  ["*page.tsx", "The page component to display for the URL of the directory", "No"],
  ["*layout.tsx", "The layout component to use for the URL tree of the directory path", "No"],
  ["*placeholder.tsx", "The component to display while the page component is being fetched", "No"],
  [
    "*before.ts",
    <>
      The function to evaluate <strong>before</strong> rendering the page component
    </>,
    "No",
  ],
] as const;

const DEFAULT_COMPONENT_EXPORT = `export default function ComponentName {
  return <div>Hello Firedeck</div>;
}
`;

const DEFAULT_BEFORE_EXPORT = `// import { redirect } from "react-router";

export default function ComponentName {
  return true;
  // return redirect("redirect-path"); // Redirect to another page
}
`;

export default function DirectoryBasedRouting() {
  return (
    <div className="space-y-4">
      <Title>Directory Based Routing</Title>

      <Breadcrumbs>
        <BreadcrumbItem
          as={Link}
          to={{ pathname: MainRoute.MODULES_PAGE, hash: "#client-module-features" }}>
          Modules
        </BreadcrumbItem>
        <BreadcrumbItem>Directory Based Routing</BreadcrumbItem>
      </Breadcrumbs>

      <HeaderAnchor as="h1" href="#directory-based-routing">
        Directory Based Routing
      </HeaderAnchor>

      <p>
        Client modules use directory based routing, where the URL paths are generated based on the
        <code className="inline-code">&lt;client-module&gt;/pages/</code> directory structure.
      </p>

      <p>This is illustrated in the following client module directory:</p>

      <FileTreeItem
        label="<client-module>"
        className="!p-4 block border border-slate-500 rounded-lg overflow-auto"
        directory>
        <FileTreeItem label="pages" directory>
          <FileTreeItem label="(public)" description="Route group (Not part of URL)" directory>
            <FileTreeItem label="(landing)" description="Route group (Not part of URL)" directory>
              <FileTreeItem label="landing-page.tsx" description={'URL: "/"'} />
            </FileTreeItem>

            <FileTreeItem label="contact" directory>
              <FileTreeItem label="contact-page.tsx" description={'URL: "/contact"'} />
            </FileTreeItem>

            <FileTreeItem label="login" directory>
              <FileTreeItem label="login-page.tsx" description={'URL: "/login"'} />
            </FileTreeItem>
          </FileTreeItem>

          <FileTreeItem label="dashboard" directory>
            <FileTreeItem label="dashboard-layout.tsx" />
            <FileTreeItem label="dashboard-page.tsx" description={'URL: "/dashboard/"'} />
            <FileTreeItem label="dashboard-before.ts" />

            <FileTreeItem label="users" directory>
              <FileTreeItem label="users-page.tsx" description={'URL: "/dashboard/users"'} />
              <FileTreeItem label="users-placeholder.tsx" />

              <FileTreeItem label="[userId]" directory>
                <FileTreeItem
                  label="user-details-page.tsx"
                  description={'URL: "/dashboard/users/:userId"'}
                />
              </FileTreeItem>
            </FileTreeItem>
          </FileTreeItem>
        </FileTreeItem>

        <FileTreeItem label="index.tsx" />
        <FileTreeItem label="index.css" />
        <FileTreeItem label="root.tsx" />
      </FileTreeItem>

      <p>
        At compile-time, Firedeck builds the client module router from the{" "}
        <code className="inline-code">&lt;client-module&gt;/pages/</code> directory.
      </p>

      <p>
        Firedeck examines this directory in a depth-first manner searching for the following file
        name patterns within each directory:
      </p>

      <div className="overflow-auto">
        <Table
          columns={[
            { id: "pattern", label: "File Name Suffix Pattern", visible: true },
            { id: "description", label: "Description", visible: true },
            { id: "required", label: "Required In Directory", visible: true },
          ]}>
          {CLIENT_MODULE_FILE_PATTERNS.map(([pattern, description, required], idx) => (
            <TableRow
              key={idx}
              cells={[
                {
                  id: "pattern",
                  render: () => (
                    <code className="text-black dark:text-white lowercase inline-code">
                      {pattern}
                    </code>
                  ),
                },
                {
                  id: "description",
                  render: () => <p className="text-black dark:text-white">{description}</p>,
                },
                {
                  id: "required",
                  render: () => <p className="text-black dark:text-white">{required}</p>,
                },
              ]}
            />
          ))}
        </Table>
      </div>

      <HeaderAnchor as="h2" href="#important-notes">
        ⚡ Important Notes
      </HeaderAnchor>

      <ul>
        <li>
          Client module routing is heavily inspired by{" "}
          <a href="https://nextjs.org/docs/app" target="_blank" rel="noreferrer noopener">
            Next.js&apos; App Router
          </a>
          . I highly recommend going through its documentation for more in-depth information.
        </li>

        <li>
          The generated client module router is a{" "}
          <a
            href="https://reactrouter.com/start/data/routing"
            target="_blank"
            rel="noreferrer noopener">
            data mode
          </a>{" "}
          <strong>React Router</strong> instance.
        </li>

        <li>
          Firedeck uses a <strong>suffix-based</strong> file name convention, which avoids the
          annoying <code className="inline-code">page.tsx</code> or{" "}
          <code className="inline-code">layout.tsx</code> file name duplication. This allows you to
          give descriptive names to your page files ( E.g.{" "}
          <code className="inline-code">user.page.tsx</code>,{" "}
          <code className="inline-code">settings-page.tsx</code>), enabling easy navigation in your
          editor.
        </li>

        <li>You can also co-locate other component files in the same directory without issue.</li>

        <li>
          <span>
            If defined, <code className="inline-code">*page.tsx</code>,{" "}
            <code className="inline-code">*layout.tsx</code> and{" "}
            <code className="inline-code">*placeholder.tsx</code> files must{" "}
            <strong>default export</strong> a single plain React component. E.g:
          </span>

          <div className="mt-2">
            <CodeBlock code={DEFAULT_COMPONENT_EXPORT} />
          </div>
        </li>

        <li>
          <span>
            If defined, <code className="inline-code">*before.ts</code> files must{" "}
            <strong>default export</strong> a single (async) function which can fetch data before
            the page is rendered or even redirect to another page if a condition is not met. E.g:
          </span>

          <div className="mt-2">
            <CodeBlock code={DEFAULT_BEFORE_EXPORT} />
          </div>
        </li>
      </ul>

      <GuideNavigator
        prev={{ label: "CLI Reference", path: MainRoute.CLI_REFERENCE_PAGE }}
        next={{ label: "Tailwind Configuration", path: MainRoute.TAILWIND_CONFIGURATION_PAGE }}
      />
    </div>
  );
}
