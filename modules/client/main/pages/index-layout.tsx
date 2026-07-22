import React, { ReactNode, useState } from "react";
import { Link, Outlet } from "react-router";
import FiredeckAsciiImg from "@/client/main/assets/firedeck-ascii.png";
import FiredeckIconImg from "@/client/main/assets/firedeck-icon.svg";
import { CiMenuFries } from "react-icons/ci";
import { cn } from "polymorphui/utils";
import { FaGithub } from "react-icons/fa6";
import { TbArrowGuide } from "react-icons/tb";
import { LuSettings } from "react-icons/lu";
import { MainRoute } from "@/sdk/client/routes.ts";

interface NavItem {
  path: string;
  icon: ReactNode;
  label: string;
}

const navItems: NavItem[] = [
  { path: MainRoute.GUIDE_PAGE, icon: <TbArrowGuide />, label: "Guide" },
  { path: MainRoute.CONFIG_PAGE, icon: <LuSettings />, label: "Config" },
];

export default function IndexLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = (open?: boolean) => {
    setMenuOpen(open === undefined ? !menuOpen : open);
  };

  return (
    <div className="relative h-screen flex flex-col overflow-hidden bg-black">
      <div className="px-8 py-4 border-b border-b-slate-800">
        <div className="container flex items-center gap-4">
          <Link to={MainRoute.INDEX_PAGE}>
            <span className="block w-8 sm:w-32">
              <img
                src={FiredeckIconImg}
                className="size-full sm:hidden object-contain"
                alt="Firedeck Icon"
              />
              <img
                src={FiredeckAsciiImg}
                className="max-sm:hidden size-full object-contain"
                alt="Firedeck ASCII"
              />
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-4">
            {navItems.map(({ path, icon, label }, idx) => (
              <Link
                key={path + idx}
                to={path}
                className="flex items-center gap-2 w-full transition-all text-slate-400 hover:bg-white/5 hover:text-white">
                {icon}
                <p>{label}</p>
              </Link>
            ))}
          </div>

          <span className="flex-1" />

          <button
            type="button"
            className="sm:hidden aspect-square p-2 rounded border border-slate-500 hover:cursor-pointer"
            onClick={() => handleToggleMenu()}>
            <CiMenuFries className="text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>

      <div
        className={cn(
          "sm:hidden fixed left-0 top-0 w-screen h-screen z-10 bg-transparent pointer-events-none transition-colors",
          "data-[open=true]:pointer-events-auto data-[open=true]:bg-black/50 data-[open=true]:backdrop-blur-xs",
        )}
        onClick={() => handleToggleMenu()}
        data-open={menuOpen}
      />

      <div
        className={cn(
          "sm:hidden fixed left-0 top-0 w-screen max-h-1/2 -translate-y-full z-10 bg-slate-900 rounded-bl-xl rounded-br-xl transition-transform",
          "data-[open=true]:translate-y-0",
        )}
        data-open={menuOpen}>
        <div className="container p-6 flex flex-col gap-4">
          <div className="w-32">
            <img src={FiredeckAsciiImg} className="size-full object-contain" alt="Firedeck ASCII" />
          </div>

          <div className="">
            {navItems.map(({ path, icon, label }, idx) => (
              <Link
                key={path + idx}
                to={path}
                className="flex items-center gap-2 w-full py-3.5 border-b border-b-slate-600 transition-all hover:bg-white/5 hover:pl-2">
                {icon}
                <p>{label}</p>
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            <a
              href="https://github.com/kwameopareasiedu/firedeck"
              className="aspect-square border border-white p-1.5 rounded-md"
              target="_blank"
              rel="noreferrer noopener">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
