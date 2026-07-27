import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { Title } from "@/shared/components/title.tsx";

const COMBINED_ENV_FILE = `# "main" client module env variables. The "VITE_" prefix is required for Vite applications
MAIN__VITE_API_URL=https://api.example.com
MAIN__VITE_THEME=dark

# "api" backend module env variables
API__DB_URL=psql://user:pass@localhost:5432/db
API__SERVICE_KEY=oiroinvowijref0928f2398`;

export default function EnvironmentVariablesPage() {
  return (
    <div className="space-y-4">
      <Title>Environment Variables</Title>

      <HeaderAnchor as="h1" href="#environment-variables">
        Environment Variables
      </HeaderAnchor>

      <p>
        Firedeck projects have a central <code className="inline-code">.env</code> file at the root,
        which contain env variables for all modules of the application.
      </p>

      <p>
        Each variable in the <code className="inline-code">.env</code> file must be prefixed with
        the module name and a double underscore separator (I.e.{" "}
        <code className="inline-code">&lt;MODULE_NAME&gt;__</code>). This allows Firedeck to create
        individual <code className="inline-code">.env</code> files for each module at compile time.
      </p>

      <p>As an example, let&apos;s assume you have two modules:</p>

      <ul>
        <li>
          <code className="inline-code">modules/client/main</code> (Client module)
        </li>
        <li>
          <code className="inline-code">modules/backend/api</code> (Backend module)
        </li>
      </ul>

      <p>
        To define env variables for each module, your root <code className="inline-code">.env</code>{" "}
        file will look like this:
      </p>

      <CodeBlock code={COMBINED_ENV_FILE} />

      <HeaderAnchor as="h2" href="#important-notes">
        ⚡ Important Notes
      </HeaderAnchor>

      <ul>
        <li>
          Since client modules get transformed into a Vite application, you need to prefix client
          modules env variables with <code className="inline-code">VITE_</code>. This results in a
          full prefix of <code className="inline-code">&lt;MODULE_NAME&gt;__VITE_</code>.
        </li>

        <li>
          After <code className="inline-code">firedeck compile</code>,{" "}
          <code className="inline-code">firedeck run</code> or{" "}
          <code className="inline-code">firedeck build</code> is invoked, typings are generated for
          the env file. This way your IDE can provide intellisense for{" "}
          <code className="inline-code">import.meta.env</code> and{" "}
          <code className="inline-code">process.env</code> with the exact variables in your{" "}
          <code className="inline-code">.env</code>, improving your developer experience a little
          bit more.
        </li>
      </ul>

      <GuideNavigator
        prev={{ label: "Modules", path: MainRoute.MODULES_PAGE }}
        next={{ label: "Firedeck Runtime", path: MainRoute.FIREDECK_RUNTIME_PAGE }}
      />
    </div>
  );
}
