import React from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { BreadcrumbItem, Breadcrumbs } from "polymorphui/breadcrumbs";
import { Link } from "react-router";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { Title } from "@/shared/components/title.tsx";

const ROOT_EXAMPLE = `import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
    },
  },
});

export default function RootBuilder(appRouter: ReactNode) {
  return (
    <QueryClientProvider client={queryClient}>
      {appRouter}
    </QueryClientProvider>
  );
}`;

export default function RootBuilderPage() {
  return (
    <div className="space-y-4">
      <Title>Root Builder</Title>

      <Breadcrumbs>
        <BreadcrumbItem
          as={Link}
          to={{ pathname: MainRoute.MODULES_PAGE, hash: "#client-module-features" }}>
          Modules
        </BreadcrumbItem>
        <BreadcrumbItem>Root Builder</BreadcrumbItem>
      </Breadcrumbs>

      <HeaderAnchor as="h1" href="#root-builder">
        Root Builder
      </HeaderAnchor>

      <p>
        Each client module has a <code className="inline-code">root.tsx</code> file which exports a
        default function which is used to build the root of the resulting React app. You can use
        this file to wrap the router with other providers.
      </p>

      <p>In the example below, we wrap our router with Tanstack Query provider:</p>

      <CodeBlock code={ROOT_EXAMPLE} />

      <GuideNavigator
        prev={{ label: "Tailwind Configuration", path: MainRoute.TAILWIND_CONFIGURATION_PAGE }}
        next={{ label: "Public Directory Support", path: MainRoute.PUBLIC_DIRECTORY_SUPPORT_PAGE }}
      />
    </div>
  );
}
