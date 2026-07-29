import React from "react";
import { Title } from "@/shared/components/title.tsx";
import { HeaderAnchor } from "@/client/main/pages/guide/guide-header-anchor.tsx";
import { GuideNavigator } from "@/client/main/pages/guide/guide-navigator.tsx";
import { MainRoute } from "@/client-sdk/main.ts";
import FirebaseCreateProjectImg from "@/client/main/assets/firebase-create-project.png";
import { CodeBlock } from "@/shared/components/code-block.tsx";
import { CommandVariantTabs } from "@/shared/components/command-variant-tabs.tsx";
import { Link } from "react-router";

const FIREDECK_DEPLOY_CONFIG = `import { defineConfig } from "firedeck";

export default defineConfig({
  packageManager: {
    name: "yarn",
    version: "1.22.22",
  },
  firebase: {
    projects: {
      default: ["myawesomeproject-5aaca", ""],
    },
  },
});
`;

const FIREDECK_DEPLOY_CONFIG_UNIQUE_SUFFIX = `...

export default defineConfig({
  ...
  firebase: {
    projects: {
      default: ["myawesomeproject-5aaca", ""],
    },
  },
});
`;

export default function DeploymentPage() {
  return (
    <div className="space-y-4">
      <Title>Deployment</Title>

      <HeaderAnchor as="h1" href="#deployment">
        Deployment
      </HeaderAnchor>

      <p>
        You&apos;re done with your Firedeck application and want to deploy it so that it&apos;s
        publicly accessible. Firedeck allows you to easily do this.
      </p>

      <HeaderAnchor as="h2" href="#create-a-firebase-project">
        Create A Firebase Project
      </HeaderAnchor>

      <p>
        Your first step is to log into your{" "}
        <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer noopener">
          Firebase console
        </a>{" "}
        and create a project.
      </p>

      <div className="w-full md:max-w-3/4">
        <img
          src={FirebaseCreateProjectImg}
          className="size-full object-contain"
          alt="New Firebase Project"
        />
      </div>

      <HeaderAnchor as="h2" href="#update-firedeck-config">
        Update Firedeck Config
      </HeaderAnchor>

      <p>
        Next, add your newly created firebase project id to the{" "}
        <code className="inline-code">firedeck.config.ts</code> file at the root of your project
        with an alias of your choice. In this example, our alias is{" "}
        <code className="inline-code">default</code>.
      </p>

      <p>
        You can configure more than one Firebase project ids for different environments; dev,
        staging, test, prod, etc.
      </p>

      <CodeBlock code={FIREDECK_DEPLOY_CONFIG} />

      <HeaderAnchor as="h2" href="#deploy-your-project">
        Deploy Your Project
      </HeaderAnchor>

      <p>Deploy your Firedeck project to Firebase using the command:</p>

      <CommandVariantTabs
        activeId=""
        variants={[{ id: "", label: "Terminal", code: "firedeck deploy --alias default" }]}
        onChangeTab={() => {}}
      />

      <p>Congratulations 🎉🎉🎉! Your Firedeck project is now deployed with a live URL.</p>

      <p>
        This guide ends here. However, if you are interested in the internals of how deployment
        works, keep on reading.
      </p>

      <HeaderAnchor as="h2" href="#how-firedeck-handles-deployment">
        How Firedeck Handles Deployment
      </HeaderAnchor>

      <p>
        Firedeck manages the creation of required resources in your Firebase console, so you
        don&apos;t have to worry about it.
      </p>

      <ol>
        <li>
          Firedeck first analyzes your project, looking for all{" "}
          <Link to={{ pathname: MainRoute.MODULES_PAGE, hash: "#client-modules" }}>
            client modules
          </Link>
          .
        </li>

        <li>
          <span>
            For each client module, Firedeck will create an{" "}
            <a
              href="https://firebase.google.com/docs/web/learn-more#config-object"
              target="_blank"
              rel="noreferrer noopener">
              app configuration
            </a>{" "}
            and a{" "}
            <a
              href="https://firebase.google.com/docs/hosting/multisites#add_additional_sites"
              target="_blank"
              rel="noreferrer noopener">
              hosting site
            </a>{" "}
            within your firebase project.
          </span>

          <ul className="mt-2">
            <li>
              Firedeck generates a unique name for the app configuration and hosting site by
              combining the firebase project id with your client module name.{" "}
              <code className="inline-code">
                {"<"}firebase-project-id{">"}-{"<"}client-module-name{">"}-{"<"}unique-suffix{">"}
              </code>
              .
            </li>

            <li>
              <Link to={{ hash: "#update-firedeck-config" }}>
                When we added our firebase project id to the root{" "}
                <code className="inline-code">firedeck.config.ts</code> file
              </Link>
              , notice we used an array of two elements. The second element is a{" "}
              <strong>unique-suffix</strong> string. What is it&apos;s function? I&apos;m glad you
              asked.
            </li>

            <li>
              There might be some instances where the auto-generated app configuration or hosting
              site might already exist on Firebase. If these rare cases, you can set your{" "}
              <strong>unique-suffix</strong> string to a random string, which is appended to the the
              auto-generated name.
            </li>
          </ul>
        </li>

        <li>Firedeck builds all your project client and backend modules</li>
        <li>
          Firedeck deploys the built frontend applications to hosting first, then deploys the built
          firebase function applications in batches.
          <ul className="mt-2">
            <li>
              Batch deployment of functions helps prevent Firebase rate limiting if you have a lot
              of function files to deploy
            </li>

            <li>
              You can set the batch size using the{" "}
              <code className="inline-code">
                --functions-batch-size {"<"}number{">"}
              </code>{" "}
              option
            </li>

            <li>The default batch size is 25.</li>
          </ul>
        </li>
      </ol>

      <GuideNavigator
        prev={{ label: "Client SDK", path: MainRoute.FIREDECK_RUNTIME_PAGE }}
        next={{ label: "CLI Reference", path: MainRoute.CLI_REFERENCE_PAGE }}
      />
    </div>
  );
}
