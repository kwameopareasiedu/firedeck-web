import React from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { BreadcrumbItem, Breadcrumbs } from "polymorphui/breadcrumbs";
import { Link } from "react-router";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { Title } from "@/shared/components/title.tsx";

export default function PublicDirectorySupportPage() {
  return (
    <div className="space-y-4">
      <Title>Public Directory Support</Title>

      <Breadcrumbs>
        <BreadcrumbItem
          as={Link}
          to={{ pathname: MainRoute.MODULES_PAGE, hash: "#client-module-features" }}>
          Modules
        </BreadcrumbItem>
        <BreadcrumbItem>Public Directory Support</BreadcrumbItem>
      </Breadcrumbs>

      <HeaderAnchor as="h1" href="#tailwind-configuration">
        Public Directory Support
      </HeaderAnchor>

      <p>
        Each client module has a <code className="inline-code">public</code> directory. Changes made
        to this directory are reflected in the <code className="inline-code">public</code> directory
        of the compiled React+Vite application.
      </p>

      <GuideNavigator
        prev={{ label: "App Root Customization", path: MainRoute.APP_ROOT_CUSTOMIZATION_PAGE }}
        next={{ label: "Backend Functions", path: MainRoute.BACKEND_FUNCTIONS_PAGE }}
      />
    </div>
  );
}
