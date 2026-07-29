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

export default function Root(appRouter: ReactNode) {
  return (
    <QueryClientProvider client={queryClient}>
      {appRouter}
    </QueryClientProvider>
  );
}`;

export default function AppRootCustomizationPage() {
  return (
    <div className="space-y-4">
      <Title>App Root Customization</Title>

      <Breadcrumbs>
        <BreadcrumbItem
          as={Link}
          to={{ pathname: MainRoute.MODULES_PAGE, hash: "#client-module-features" }}>
          Modules
        </BreadcrumbItem>
        <BreadcrumbItem>App Root Customization</BreadcrumbItem>
      </Breadcrumbs>

      <HeaderAnchor as="h1" href="#app-root-customization">
        App Root Customization
      </HeaderAnchor>

      <p>
        Each client module has an <code className="inline-code">index.tsx</code> file which{" "}
        <strong>default exports</strong>a component function which is used to build the root of the
        resulting frontend application. You can use this file to wrap the router with other
        providers.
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
