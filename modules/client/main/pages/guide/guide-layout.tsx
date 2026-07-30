import React, { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { cn } from "polymorphui/utils";
import { MainRoute } from "@/client-sdk/main.ts";
import { ParentScrollManager } from "@/shared/components/parent-scroll-manager.tsx";

interface NavItem {
  path: string;
  label: string;
}

interface NavSection {
  label: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    label: "Introduction",
    items: [
      { label: "Getting Started", path: MainRoute.GUIDE_PAGE },
      { label: "Philosophy", path: MainRoute.PHILOSOPHY_PAGE },
    ],
  },
  {
    label: "Guide",
    items: [
      { label: "Project Structure", path: MainRoute.PROJECT_STRUCTURE_PAGE },
      { label: "Modules", path: MainRoute.MODULES_PAGE },
      { label: "Environment Variables", path: MainRoute.ENVIRONMENT_VARIABLES_PAGE },
      { label: "Firedeck Runtime", path: MainRoute.FIREDECK_RUNTIME_PAGE },
      { label: "Client SDK", path: MainRoute.CLIENT_SDK_PAGE },
      { label: "Deployment", path: MainRoute.DEPLOYMENT_PAGE },
      { label: "CLI Reference", path: MainRoute.CLI_REFERENCE_PAGE },
    ],
  },
  {
    label: "Client Module",
    items: [
      { label: "Directory Based Routing", path: MainRoute.DIRECTORY_BASED_ROUTING_PAGE },
      { label: "Tailwind Configuration", path: MainRoute.TAILWIND_CONFIGURATION_PAGE },
      { label: "App Root Customization", path: MainRoute.APP_ROOT_CUSTOMIZATION_PAGE },
      { label: "Public Directory Support", path: MainRoute.PUBLIC_DIRECTORY_SUPPORT_PAGE },
    ],
  },
  {
    label: "Backend Module",
    items: [{ label: "Backend Functions", path: MainRoute.BACKEND_FUNCTIONS_PAGE }],
  },
];

export default function GuideLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = (open?: boolean) => {
    setMenuOpen(open === undefined ? !menuOpen : open);
  };

  return (
    <div className="relative h-full flex flex-col overflow-hidden">
      <div className="md:hidden border-b border-b-slate-200 dark:border-b-slate-800">
        <div className="container">
          <button
            className="flex items-center gap-2 dark:text-white"
            onClick={() => handleToggleMenu()}>
            Menu
          </button>
        </div>
      </div>

      <div className="flex-1 container p-0 flex flex-col md:flex-row overflow-hidden">
        <div className="hidden md:block w-full max-w-60 overflow-auto border-r border-r-slate-800">
          <NavMenu onNavLinkClick={() => handleToggleMenu(false)} />
        </div>

        <div id="guide-outlet" className="flex-1 container overflow-auto">
          <ParentScrollManager />
          <Outlet />
        </div>
      </div>

      <div
        className={cn(
          "md:hidden absolute left-0 top-0 size-full z-10 bg-transparent pointer-events-none transition-colors",
          "data-[open=true]:pointer-events-auto data-[open=true]:bg-black/50 data-[open=true]:backdrop-blur-xs",
        )}
        onClick={() => handleToggleMenu()}
        data-open={menuOpen}
      />

      <div
        className={cn(
          "md:hidden absolute left-0 top-0 size-full max-w-3/4 bg-white dark:bg-slate-900 z-10 -translate-x-full transition-transform overflow-auto",
          "data-[open=true]:translate-x-0",
        )}
        data-open={menuOpen}>
        <NavMenu onNavLinkClick={() => handleToggleMenu(false)} />
      </div>
    </div>
  );
}

interface NavMenuProps {
  onNavLinkClick: () => void;
}

function NavMenu({ onNavLinkClick }: NavMenuProps) {
  return (
    <div className="flex flex-col container gap-4">
      {NAV_SECTIONS.map((navSection, sectionIdx) => (
        <div key={navSection.label + sectionIdx} className="">
          <h4 className="text-lg font-semibold">{navSection.label}</h4>

          <div className="space-y-0.5 mt-2">
            {navSection.items.map((navItem, navIdx) => (
              <NavLink
                key={navItem.path + navIdx}
                to={navItem.path}
                className={({ isActive }) =>
                  cn(
                    "block hover:text-black hover:dark:text-white",
                    isActive ? "text-black dark:text-white" : "text-slate-400",
                  )
                }
                onClick={onNavLinkClick}
                end>
                {navItem.label}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
