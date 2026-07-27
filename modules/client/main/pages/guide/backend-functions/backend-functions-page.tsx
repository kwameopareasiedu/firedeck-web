import React from "react";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { BreadcrumbItem, Breadcrumbs } from "polymorphui/breadcrumbs";
import { Link } from "react-router";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { Title } from "@/shared/components/title.tsx";

const DEFAULT_BACKEND_FUNCTION_EXPORT = `import { onCall } from "firebase-functions/v2/https"; // HTTPS request handler
// import { onDocumentUpdatedWithAuthContext } from "firebase-functions/v2/firestore"; // Firestore document update handler
// import { onObjectFinalized } from "firebase-functions/v2/storage"; // Storage object uploaded handler

export default onCall(async function (req) {
    return "Hello";
});
`;

export default function BackendFunctionsPage() {
  return (
    <div className="space-y-4">
      <Title>Backend Functions</Title>

      <Breadcrumbs>
        <BreadcrumbItem
          as={Link}
          to={{ pathname: MainRoute.MODULES_PAGE, hash: "#backend-module-features" }}>
          Modules
        </BreadcrumbItem>
        <BreadcrumbItem>Backend Functions</BreadcrumbItem>
      </Breadcrumbs>

      <HeaderAnchor as="h1" href="#directory-based-routing">
        Backend Functions
      </HeaderAnchor>

      <p>
        <a
          href="https://firebase.google.com/docs/functions"
          target="_blank"
          rel="noreferrer noopener">
          Firebase cloud functions
        </a>{" "}
        allows you to write backend functions that are triggered in response to HTTPS requests,
        background events or cron schedules.
      </p>

      <p>
        Your backend module function files must <strong>default export</strong> a
        functions-compatible handler.
      </p>

      <p>
        As an example, the handler below is called in response to an HTTPS call from the frontend
        firebase SDK and returns <code className="inline-code">&quot;Hello&quot;</code> string as a
        response.
      </p>

      <div className="mt-2">
        <CodeBlock code={DEFAULT_BACKEND_FUNCTION_EXPORT} />
      </div>

      <HeaderAnchor as="h2" href="#important-notes">
        ⚡ Important Notes
      </HeaderAnchor>

      <ul>
        <li>
          Since a default export is used in the backend module function file, the generated name is
          based on the filename. E.g. a file named{" "}
          <code className="inline-code">get-user-data.ts</code> would yield a generated function
          name of <code className="inline-code">getUserData</code>.
        </li>

        <li>
          <span>
            All functions in a backend module are compiled to one firebase execution unit.
          </span>

          <ul className="mt-2">
            <li>
              As an example, if your backend module contains 5 function files, the compiled function
              will contain all 5 functions, even though only one is called by Firebase to handle an
              event.
            </li>

            <li>
              This means if one of your functions imports a very heavy dependency, it will affect
              the cold start times of every other function in that module.
            </li>

            <li>
              So it&apos;s always a good idea to separate functions with heavy dependencies into
              their own backend modules to avoid this issue.
            </li>
          </ul>
        </li>
      </ul>

      <GuideNavigator
        prev={{ label: "Backend Functions", path: MainRoute.PUBLIC_DIRECTORY_SUPPORT_PAGE }}
      />
    </div>
  );
}
