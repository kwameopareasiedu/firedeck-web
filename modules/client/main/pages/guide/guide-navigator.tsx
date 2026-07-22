import React, { ReactNode } from "react";
import { Link } from "react-router";

interface GuideNav {
  label: string;
  path: string;
}

interface GuideNavigatorProps {
  prev?: GuideNav;
  next?: GuideNav;
}

export function GuideNavigator({ prev, next }: GuideNavigatorProps) {
  return (
    <div className="grid grid-col-1 md:grid-cols-2 gap-4 pt-4 border-t border-t-slate-600">
      {prev ? <NavigatorLink {...prev}>Previous page</NavigatorLink> : <span />}
      {next ? <NavigatorLink {...next}>Next page</NavigatorLink> : <span />}
    </div>
  );
}

interface NavigatorLink extends GuideNav {
  children: ReactNode;
}

function NavigatorLink({ path, label, children }: NavigatorLink) {
  return (
    <Link to={path} className="block w-full">
      <button
        type="button"
        className="w-full border rounded-lg border-slate-600 p-4 hover:border-white">
        <small className="text-xs">{children}</small>

        <p>{label}</p>
      </button>
    </Link>
  );
}
