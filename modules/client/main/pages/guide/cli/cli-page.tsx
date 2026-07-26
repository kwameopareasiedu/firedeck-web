import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";

export default function CliPage() {
  return (
    <div className="">
      <GuideNavigator
        prev={{ label: "Features", path: MainRoute.FEATURES_PAGE }}
        next={{ label: "Directory Based Routing", path: MainRoute.DIRECTORY_BASED_ROUTING_PAGE }}
      />
    </div>
  );
}
