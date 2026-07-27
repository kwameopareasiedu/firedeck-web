import React from "react";
import { MainRoute } from "@/client-sdk/main.ts";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { Title } from "@/shared/components/title.tsx";
import { Link } from "react-router";
import { FileTreeItem } from "@/shared/components/file-tree-item.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";

const FIREBASE_APP_CONFIG = `const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  measurementId: ""
};`;

const CLIENT_ROUTING_EXAMPLE = `/* modules/client/main/pages/index-page.tsx */

import { Link, useNavigate } from "react-router";
import { AdminRoute } from "@/client-sdk/admin-api"; // Auto-generated SDK file
import { MainRoute } from "@/client-sdk/main-api"; // Auto-generated SDK file

export function IndexPage() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(MainRoute.ABOUT_PAGE);
  }

  return (
    <div>
      <Link to={MainRoute.CONTACT_PAGE}>Go to contacts</Link>
      <button onClick={handleNavigate}>Go to features page</button>

      {/* Will navigate to a 404, since settings-page.tsx does not exist in the "main" module */}
      <Link to={AdminRoute.SETTINGS_PAGE}>Go to admin settings</Link>
    </div>
  );
}`;

const ROUTE_ENUM_MEMBERS = `export enum MainRoute {
  INDEX_PAGE = "/",
  ABOUT_PAGE = "/about",
}
   
export enum AdminRoute {
  INDEX_PAGE = "/",
  SETTINGS_PAGE = "/settings",
}`;

export default function ClientSdkPage() {
  return (
    <div className="space-y-4">
      <Title>Client SDK</Title>

      <HeaderAnchor as="h1" href="#client-sdk">
        Client SDK
      </HeaderAnchor>

      <HeaderAnchor as="h2" href="#calling-backend-functions">
        Calling Backend Functions
      </HeaderAnchor>

      <p>
        As mentioned before, client and server <Link to={MainRoute.MODULES_PAGE}>modules</Link> are
        compiled to React+Vite apps and Firebase functions app respectively.
      </p>

      <p>
        When you have both client and server modules present in your Firedeck project, your client
        modules would have had to use the <code className="inline-code">httpsCallable</code>{" "}
        function from <code className="inline-code">firebase/functions</code> import to invoke
        backend functions.
      </p>

      <p>
        Firedeck saves you this trouble and automatically generates a client SDK for you, which
        allows your client modules to communicate with your backend modules.
      </p>

      <p>
        The client SDK, which lives at <code className="inline-code">firedeck/sdk/client</code>,
        contains generated route enums for page navigation as well as typed functions for calling
        your backend module functions.
      </p>

      <p>
        As an example, here&apos;s a project structure with two client modules;{" "}
        <code className="inline-code">main</code> and <code className="inline-code">admin</code>:
      </p>

      <FileTreeItem
        label="<project-root>"
        className="!p-4 block border border-slate-500 rounded-lg overflow-auto"
        directory>
        <FileTreeItem label="firedeck" className="text-slate-400" directory>
          <FileTreeItem label="client-sdk" directory>
            <FileTreeItem
              label="admin-api.ts"
              description={'Generated SDK source file for "admin" client module'}
            />
            <FileTreeItem
              label="main-api.ts"
              description={'Generated SDK source file for "main" client module'}
            />
            <FileTreeItem label="..." />
          </FileTreeItem>
        </FileTreeItem>

        <FileTreeItem label="modules" directory>
          <FileTreeItem label="client" directory>
            <FileTreeItem label="admin" directory />
            <FileTreeItem label="main" directory />
          </FileTreeItem>
        </FileTreeItem>

        <FileTreeItem label="..." />
      </FileTreeItem>

      <p>
        You&apos;ll notice that each client module has a corresponding{" "}
        <code className="inline-code">*-api.ts</code> file in the SDK directory. Why is this, you
        might ask? Why not one unified SDK file all client modules can use?
      </p>

      <p>
        For frontend applications to connect to Firebase services, they need to be configured with
        an app configuration object which is used to initialize Firebase. The configuration object
        looks like this:
      </p>

      <CodeBlock code={FIREBASE_APP_CONFIG} />

      <p>Now, to answer the earlier question.</p>

      <p>
        Each client module is essentially and frontend application, and thus must have its own app
        configuration object to which all <code className="inline-code">httpsCallable</code> usages
        are scoped.
      </p>

      <p>
        So, for a backend function (say <code className="inline-code">getUsers</code>), each
        generated client SDK file would have an exported function{" "}
        <code className="inline-code">callGetUsers</code> which is scoped to the client&apos;s app
        configuration object.
      </p>

      <HeaderAnchor as="h2" href="#client-routing">
        Client Routing
      </HeaderAnchor>

      <p>
        Each generated client SDK file also exports an enum containing the URL paths of the module.
      </p>

      <p>
        As an example, let&apos;s take the following project structure below with two modules;{" "}
        <code className="inline-code">main</code> and <code className="inline-code">admin</code>:
      </p>

      <FileTreeItem
        label="<project-root>"
        className="!p-4 block border border-slate-500 rounded-lg overflow-auto"
        directory>
        <FileTreeItem label="modules" directory>
          <FileTreeItem label="client" directory>
            <FileTreeItem label="admin" directory>
              <FileTreeItem label="pages" directory>
                <FileTreeItem label="index-page.tsx" />

                <FileTreeItem label="contact" directory>
                  <FileTreeItem label="contact-page.tsx" />
                </FileTreeItem>

                <FileTreeItem label="features" directory>
                  <FileTreeItem label="features-page.tsx" />
                </FileTreeItem>
              </FileTreeItem>
            </FileTreeItem>

            <FileTreeItem label="main" directory>
              <FileTreeItem label="pages" directory>
                <FileTreeItem label="settings" directory>
                  <FileTreeItem label="settings-page.tsx" />
                </FileTreeItem>
              </FileTreeItem>
            </FileTreeItem>
          </FileTreeItem>
        </FileTreeItem>

        <FileTreeItem label="..." />
      </FileTreeItem>

      <p>You can access the routes for these modules in a component like so:</p>

      <CodeBlock code={CLIENT_ROUTING_EXAMPLE} />

      <HeaderAnchor as="h2" href="#important-notes">
        ⚡ Important Notes
      </HeaderAnchor>

      <ul>
        <li>
          When calling generated SDK functions, make sure to import from the correct generated API
          file. As an example, in{" "}
          <code className="inline-code">modules/client/main/pages/index-page.tsx</code>, you would
          use the{" "}
          <code className="inline-code">
            import {"{}"} from &quot;@/sdk/client/main-api.ts&quot;;
          </code>
          .
        </li>

        <li>
          Route enums are derived from the module name, so <code className="inline-code">main</code>{" "}
          module would yield <code className="inline-code">enum MainRoute {"{}"}</code>, likewise,{" "}
          <code className="inline-code">admin</code> module would yield{" "}
          <code className="inline-code">enum AdminRoute {"{}"}</code>.
        </li>

        <li>
          <span>
            Route enum members are derived from page file names. Thus, the folder structure above
            would yield the route enums:
          </span>

          <div className="mt-2">
            <CodeBlock code={ROUTE_ENUM_MEMBERS} />
          </div>
        </li>

        <li>Navigating to a route in a different module will display a 404 (Not found) page.</li>

        <li>
          The client SDK is managed by the Firedeck compiler.{" "}
          <strong>Any manual changes to generated SDK files will be overwritten</strong>.
        </li>
      </ul>

      <GuideNavigator
        prev={{ label: "Firedeck Runtime", path: MainRoute.FIREDECK_RUNTIME_PAGE }}
        next={{ label: "CLI Reference", path: MainRoute.CLI_REFERENCE_PAGE }}
      />
    </div>
  );
}
