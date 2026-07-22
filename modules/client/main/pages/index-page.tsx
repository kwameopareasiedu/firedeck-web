import React from "react";
import { Button } from "polymorphui/button";
import FiredeckPipelineImg from "@/client/main/assets/firedeck-pipeline.png";
import { Link } from "react-router";
import { MainRoute } from "@/sdk/client/routes.ts";

export default function IndexPage() {
  return (
    <div className="h-full py-8 overflow-auto">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
          <p className="text-center font-bold tracking-wider text-slate-400 lg:text-left">
            Firedeck
          </p>

          <hr className="w-12 max-lg:mx-auto border-slate-600 lg:text-left" />

          <h3 className="text-3xl text-center lg:text-left lg:text-5xl">
            A batteries-included application <strong>compiler</strong> for Firebase-backed React
            SPAs.
          </h3>

          <p className="text-center lg:text-left`">
            Not another &quot;<i>React framework</i>&quot; or a &quot;<i>Next.js killer</i>
            &quot;. We have many of those already.
          </p>

          <p className="text-center lg:text-left`">
            <strong>Firedeck</strong> compiles your project modules into a fully managed{" "}
            <a
              href="https://turborepo.dev"
              className="text-blue-300"
              target="_blank"
              rel="noreferrer">
              Turbo
            </a>{" "}
            runtime that you can run, build and deploy to Firebase, using existing tools you already
            know and love.
          </p>

          <div className="flex items-center max-lg:justify-center gap-4">
            <Link to={MainRoute.GUIDE_PAGE}>
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-3 lg:p-8">
          <img src={FiredeckPipelineImg} className="object-contain size-full" alt="Firedeck" />
        </div>
      </div>
    </div>
  );
}
