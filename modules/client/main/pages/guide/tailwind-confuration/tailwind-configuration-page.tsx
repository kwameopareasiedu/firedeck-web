import React from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { BreadcrumbItem, Breadcrumbs } from "polymorphui/breadcrumbs";
import { Link } from "react-router";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { Title } from "@/shared/components/title.tsx";

export default function TailwindConfigurationPage() {
  return (
    <div className="space-y-4">
      <Title>Tailwind Configuration</Title>

      <Breadcrumbs>
        <BreadcrumbItem
          as={Link}
          to={{ pathname: MainRoute.MODULES_PAGE, hash: "#client-module-features" }}>
          Modules
        </BreadcrumbItem>
        <BreadcrumbItem>Tailwind Configuration</BreadcrumbItem>
      </Breadcrumbs>

      <HeaderAnchor as="h1" href="#tailwind-configuration">
        Tailwind Configuration
      </HeaderAnchor>

      <p>
        Client modules are configured to use{" "}
        <a href="https://tailwindcss.com" target="_blank" rel="noreferrer noopener">
          Tailwind 4
        </a>{" "}
        right out of the box.
      </p>

      <p>
        Simply add Tailwind class names in component files or put reusable class names in the
        <code className="inline-code">&lt;client-module&gt;/index.css</code> file.
      </p>

      <GuideNavigator
        prev={{ label: "Directory Based Routing", path: MainRoute.DIRECTORY_BASED_ROUTING_PAGE }}
        next={{ label: "App Root Customization", path: MainRoute.APP_ROOT_CUSTOMIZATION_PAGE }}
      />
    </div>
  );
}
