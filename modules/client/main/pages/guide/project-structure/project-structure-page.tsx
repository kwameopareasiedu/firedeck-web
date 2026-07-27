import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { FileTreeItem } from "@/shared/components/file-tree-item.tsx";
import { Title } from "@/shared/components/title.tsx";

export default function ProjectStructurePage() {
  return (
    <div className="space-y-4">
      <Title>Project Structure</Title>

      <HeaderAnchor as="h1" href="#project-structure">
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

      <GuideNavigator
        prev={{ label: "Philosophy", path: MainRoute.PHILOSOPHY_PAGE }}
        next={{ label: "Modules", path: MainRoute.MODULES_PAGE }}
      />
    </div>
  );
}
