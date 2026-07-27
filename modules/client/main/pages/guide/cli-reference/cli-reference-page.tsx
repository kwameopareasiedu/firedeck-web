import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { Title } from "@/shared/components/title.tsx";

export default function CliReferencePage() {
  return (
    <div className="">
      <Title>CLI Reference</Title>

      <GuideNavigator
        prev={{ label: "Client SDK", path: MainRoute.CLIENT_SDK_PAGE }}
        next={{ label: "Directory Based Routing", path: MainRoute.DIRECTORY_BASED_ROUTING_PAGE }}
      />
    </div>
  );
}
