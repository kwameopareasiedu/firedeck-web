import React from "react";
import { Title } from "@/shared/components/title.tsx";
import { HeaderAnchor } from "@/shared/components/header-anchor.tsx";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { Link } from "react-router";
import { ParentScrollManager } from "@/shared/components/parent-scroll-manager.tsx";

const FIREDECK_TEMPLATE = `import { defineConfig } from "firedeck";
import type { UserConfig } from "vite";

export default defineConfig({
  packageManager: {
    name: "npm" | "yarn",
    version: string,
  },
  
  vite?: ((args: {
    mode: "dev" | "build";
    moduleName: string;
    env: Record<string, string | undefined>;
  }) => Promise<UserConfig>) | UserConfig;,
  
  firebase?: {
    projects: Record<string, [string, string]>,
    
    firestore?: {
      indexes?: FirestoreIndex[];
      rules?: string;
    };
    
    storage?: {
      rules?: string;
    };
  }
});`;

const DEFAULT_FIRESTORE_RULES = `rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}`;
const DEFAULT_STORAGE_RULES = `
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /** {
      allow read, write: if false;
    }
  }
}`;

export default function ConfigPage() {
  return (
    <div id="config-outlet" className="h-full overflow-auto space-y-4 container">
      <ParentScrollManager />

      <Title>Configuring Firedeck</Title>

      <HeaderAnchor as="h1" href="#configuring-firedeck">
        Configuring Firedeck
      </HeaderAnchor>

      <p>
        When <code className="inline-code">firedeck compile</code>,{" "}
        <code className="inline-code">firedeck run</code> or{" "}
        <code className="inline-code">firedeck build</code> is invoked, Firedeck compiles the
        <code className="inline-code">modules</code> directory into a full runtime.
      </p>

      <p>
        Prior to compilation, the <code className="inline-code">firedeck.config.ts</code> at the
        project root is evaluated, and the returned config controls how Firedeck acts on your
        project.
      </p>

      <p>
        In this guide, we&apos;ll take a look at the configuration returned by{" "}
        <code className="inline-code">firedeck.config.ts</code>.
      </p>

      <HeaderAnchor as="h2" href="#all-config-options">
        All Config Options
      </HeaderAnchor>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="col-span-1 md:col-span-3">
          <CodeBlock code={FIREDECK_TEMPLATE} />
        </div>

        <ul className="col-span-1 md:col-span-1">
          <li>
            <Link to="#package-manager">
              <code className="inline-code">packageManager</code>
            </Link>

            <ul className="mt-2">
              <li>
                <Link to="#package-manager-name">
                  <code className="inline-code">packageManager.name</code>
                </Link>
              </li>

              <li>
                <Link to="#package-manager-version">
                  <code className="inline-code">packageManager.version</code>
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <Link to="#vite">
              <code className="inline-code">vite</code>
            </Link>
          </li>

          <li>
            <Link to="#firebase">
              <code className="inline-code">firebase</code>
            </Link>

            <ul className="mt-2">
              <li>
                <Link to="#firebase-projects">
                  <code className="inline-code">firebase.projects</code>
                </Link>
              </li>

              <li>
                <Link to="#firebase-firestore">
                  <code className="inline-code">firebase.firestore</code>
                </Link>

                <ul className="mt-2">
                  <li>
                    <Link to="#firebase-firestore-indexes">
                      <code className="inline-code">firebase.firestore.indexes</code>
                    </Link>
                  </li>

                  <li>
                    <Link to="#firebase-firestore-rules">
                      <code className="inline-code">firebase.firestore.rules</code>
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <Link to="#firebase-storage">
                  <code className="inline-code">firebase.storage</code>
                </Link>

                <ul className="mt-2">
                  <li>
                    <Link to="#firebase-storage-rules">
                      <code className="inline-code">firebase.storage.rules</code>
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <HeaderAnchor as="h2" className="inline-code" href="#package-manager">
        packageManager
      </HeaderAnchor>

      <p>Configuration for the package manager to use for the generated Turbo runtime.</p>

      <HeaderAnchor as="h3" className="inline-code" href="#package-manager-name">
        packageManager.name
      </HeaderAnchor>

      <p>Package manager name. Supported values are:</p>

      <ul>
        <li>
          <code className="inline-code">npm</code>
        </li>
        <li>
          <code className="inline-code">yarn</code>
        </li>
      </ul>

      <HeaderAnchor as="h3" className="inline-code" href="#package-manager-version">
        packageManager.version
      </HeaderAnchor>

      <p>Package manager version which is obtained from the system automatically.</p>

      <HeaderAnchor as="h2" className="inline-code" href="#vite">
        vite
      </HeaderAnchor>

      <p>
        <a href="https://vite.dev/config/" target="_blank" rel="noreferrer noopener">
          Vite configuration object
        </a>{" "}
        or an (async) function which returns a{" "}
        <a href="https://vite.dev/config/" target="_blank" rel="noreferrer noopener">
          Vite configuration object
        </a>
        .
      </p>

      <p>
        If a function is provided, it is evaluated for each client module and is passed an object
        with <code className="inline-code">moduleName</code>,{" "}
        <code className="inline-code">mode</code> (<code className="inline-code">dev</code>,{" "}
        <code className="inline-code">build</code>) and the <code className="inline-code">env</code>{" "}
        object for the module.
      </p>

      <HeaderAnchor as="h2" className="inline-code" href="#firebase">
        firebase
      </HeaderAnchor>

      <p>Configuration object for Firebase backend.</p>

      <HeaderAnchor as="h3" className="inline-code" href="#firebase-projects">
        firebase.projects
      </HeaderAnchor>

      <p>
        A map of Firebase project alias to a 2-element array of the{" "}
        <strong>Firebase project id</strong> and a <strong>custom hosting target name</strong>.
      </p>

      <HeaderAnchor as="h3" className="inline-code" href="#firebase-firestore">
        firebase.firestore
      </HeaderAnchor>

      <p>Configuration for the NoSQL Firebase Firestore cloud database.</p>

      <HeaderAnchor as="h4" className="inline-code" href="#firebase-firestore-indexes">
        firebase.firestore.indexes
      </HeaderAnchor>

      <p>
        List of Firestore indexes. This contents of this list are typically not known before you
        interact with a deployed version of your application.
      </p>

      <p>
        During usage, when an index is required for a certain operation, you&apos;ll see the errors
        in your Google Cloud Platform logs with a link to create the specific index.
      </p>

      <p>
        On the page to create the index, you&apos;ll see the parameters that are required in this
        list.
      </p>

      <HeaderAnchor as="h4" className="inline-code" href="#firebase-firestore-rules">
        firebase.firestore.rules
      </HeaderAnchor>

      <p>
        Security rules for Firebase Firestore. If not provided, it defaults to zero-public-access.
      </p>

      <CodeBlock code={DEFAULT_FIRESTORE_RULES} />

      <HeaderAnchor as="h3" className="inline-code" href="#firebase-storage">
        firebase.storage
      </HeaderAnchor>

      <p>Configuration for the Firebase Storage service.</p>

      <HeaderAnchor as="h4" className="inline-code" href="#firebase-storage-rules">
        firebase.storage.rules
      </HeaderAnchor>

      <p>
        Security rules for Firebase Storage. If not provided, it defaults to zero-public-access.
      </p>

      <CodeBlock code={DEFAULT_STORAGE_RULES} />
    </div>
  );
}
