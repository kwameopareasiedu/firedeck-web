import React, { HTMLAttributes, ReactNode } from "react";
import { cn } from "polymorphui/utils";
import { CiFileOn, CiFolderOn } from "react-icons/ci";

interface FileTreeItemProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  description?: ReactNode;
  directory?: boolean;
}

export function FileTreeItem({
  children,
  className,
  label,
  description,
  directory,
  ...rest
}: FileTreeItemProps) {
  return (
    <div className={cn(className, "pl-6")} {...rest}>
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span className="size-4">{directory ? <CiFolderOn /> : <CiFileOn />}</span>

        <p>
          {label}
          {directory && "/"}
        </p>

        {description && <hr className="flex-1 min-w-12 border-dashed opacity-15" />}

        {description && (
          <p className="text-slate-500 dark:text-slate-400 text-right">{description}</p>
        )}
      </div>

      {children}
    </div>
  );
}
