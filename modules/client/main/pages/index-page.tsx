import React, { useState } from "react";
import { Button } from "polymorphui/button";
import FiredeckPipelineImg from "@/client/main/assets/firedeck-pipeline.png";
import FiredeckPipelineWhiteImg from "@/client/main/assets/firedeck-pipeline-white.png";
import { Link } from "react-router";
import { MainRoute } from "@/client-sdk/main.ts";
import { Table, TableRow } from "polymorphui/table";
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel } from "polymorphui/accordion";
import { FaQuestionCircle } from "react-icons/fa";
import { FaLinux, FaSquareCaretRight, FaWindows } from "react-icons/fa6";
import { SiMacos } from "react-icons/si";
import { Tooltip } from "polymorphui/tooltip";

const FIREDECK_COMPARISON_NOTES = [
  ["⏳ Manually configure Vite", "⚡ Managed Vite frontend applications"],
  ["⏳ Manually configure React Router", "⚡ Directory based routing configured"],
  ["⏳ Manually configure Firebase", "⚡ Managed Firebase backend applications"],
  ["⏳ Maintain code to connect with backend", "⚡ Auto-generated typed client SDK"],
] as const;

const FIREDECK_FAQS = [
  [
    "Why not just Vite?",
    <>
      <p>
        Vite offers amazing tooling, which is why Firedeck incorporates it to handle its frontend
        tooling. But that&apos;s it;{" "}
        <span className="italic font-semibold">Vite handles frontend tooling only</span>. Firedeck
        is a full-stack application compiler that can handle{" "}
        <span className="italic font-semibold">multiple </span> frontend and backend applications.
      </p>

      <br />

      <p>
        If your project has multiple frontend applications, you&apos;d need to configure and manage
        multiple Vite applications. Firedeck takes all of this from your hands.
      </p>
    </>,
  ],
  [
    "Why Firebase?",
    <>
      <p>
        Firedeck is built around React single-page applications (SPAs). Firebase compliments SPAs
        very well by being a standalone Backend-As-A-Service (BaaS).
      </p>

      <br />

      <p>
        Firebase offers an emulator suite which is enabled very quick prototyping even when offline,
        cloud functions for event handling (HTTPS, database updates, file uploads, etc) and hosting
        services for your frontend applications also.
      </p>
    </>,
  ],
  [
    "Who is this for?",
    <>
      <p>
        Firedeck is opinionated and isn&apos;t meant for every React developer. Firedeck is ideal
        for projects that use:
      </p>

      <br />

      <ul className="list-disc pl-4">
        <li>React, Vite, React Router</li>
        <li>Firebase Cloud Functions, Firebase Hosting</li>
        <li>Directory based routing (Similar to Next.js app router)</li>
        <li>No SSR complexity</li>
      </ul>
    </>,
  ],
] as const;

export default function IndexPage() {
  const [openFaqs, setOpenFaqs] = useState<string[]>([]);

  return (
    <div className="h-full py-8 overflow-auto space-y-8">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-9">
        <div className="flex flex-col gap-4 col-span-1 lg:col-span-4">
          <div className="flex items-center justify-center lg:justify-start gap-1.5">
            <p className="font-bold tracking-wider text-slate-400 lg:text-left">Firedeck</p>

            <Tooltip description="Linux">
              <FaLinux />
            </Tooltip>

            <Tooltip description="Windows">
              <FaWindows />
            </Tooltip>

            <Tooltip description="Mac OS">
              <SiMacos className="text-4xl" />
            </Tooltip>
          </div>

          <h3 className="text-3xl text-center lg:text-left lg:text-5xl">
            A batteries-included application <strong>compiler</strong> for Firebase-backed React
            SPAs.
          </h3>

          <p className="text-center lg:text-left">
            Not another &quot;<i>React framework</i>&quot; or a &quot;<i>Next.js killer</i>
            &quot;. We have many of those already.
          </p>

          <p className="text-center lg:text-left">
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

        <div className="col-span-1 lg:col-span-5 lg:p-8">
          <img
            src={FiredeckPipelineImg}
            className="dark:hidden object-contain size-full"
            alt="Firedeck"
          />
          <img
            src={FiredeckPipelineWhiteImg}
            className="hidden dark:block object-contain size-full"
            alt="Firedeck"
          />
        </div>
      </div>

      <div className="bg-slate-200 dark:bg-gray-900 py-8">
        <div className="container space-y-8">
          <h1 className="text-center font-bold text-2xl ">Why Firedeck?</h1>

          <div className="overflow-auto">
            <Table
              className="w-full md:max-w-3xl mx-auto"
              columns={[
                { id: "without-firedeck", label: "Without Firedeck", visible: true },
                { id: "with-firedeck", label: "With Firedeck", visible: true },
              ]}>
              {FIREDECK_COMPARISON_NOTES.map(([manual, auto], idx) => (
                <TableRow
                  key={idx}
                  cells={[
                    { id: "without-firedeck", render: () => <p>{manual}</p> },
                    { id: "with-firedeck", render: () => <p>{auto}</p> },
                  ]}
                />
              ))}
            </Table>
          </div>

          <div className="w-full md:max-w-3xl mx-auto space-y-4">
            <Accordion value={openFaqs} onChange={setOpenFaqs}>
              {FIREDECK_FAQS.map(([question, answer]) => (
                <AccordionItem key={question} value={question}>
                  <AccordionHeader
                    className="flex items-center gap-2 h-auto bg-white dark:bg-black p-4 data-[open=true]:border-b data-[open=true]:border-b-slate-200 data-[open=true]:dark:border-b-slate-800"
                    data-open={openFaqs.includes(question)}>
                    <FaQuestionCircle />
                    <p className="flex-1 font-semibold ">{question}</p>
                    <FaSquareCaretRight
                      className="data-[open=true]:rotate-90 transition-transform"
                      data-open={openFaqs.includes(question)}
                    />
                  </AccordionHeader>

                  <AccordionPanel>{answer}</AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="grid place-items-center">
            <Link to={MainRoute.GUIDE_PAGE}>
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
