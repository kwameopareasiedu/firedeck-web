import React, { ReactNode } from "react";
import { TabItem, TabItems, TabPanel, Tabs } from "polymorphui/tabs";
import { RiNpmjsFill } from "react-icons/ri";
import { TbBrandYarn } from "react-icons/tb";

const iconMap: Record<string, React.JSX.Element> = {
  npm: <RiNpmjsFill className="text-red-500" />,
  yarn: <TbBrandYarn className="text-blue-400" />,
};

interface CodeVariant {
  id: string;
  label: string;
  code: ReactNode;
}

interface CommandVariantTabsProps {
  activeId: string;
  variants: CodeVariant[];
  onChangeTab: (variantId: string) => void;
}

export function CommandVariantTabs({ activeId, variants, onChangeTab }: CommandVariantTabsProps) {
  return (
    <div>
      <Tabs
        className="border border-slate-300 dark:border-slate-800 rounded-lg overflow-hidden"
        value={activeId}
        onChange={onChangeTab}>
        <TabItems className="border-b border-b-slate-300 dark:border-b-slate-800">
          {variants.map((variant) => (
            <TabItem
              key={variant.id}
              value={variant.id}
              className="border-none data-[active=true]:bg-slate-200 data-[active=true]:dark:bg-slate-800 inline-flex items-center gap-1">
              {iconMap[variant.id] ?? null}
              <p className="text-sm">{variant.label}</p>
            </TabItem>
          ))}
        </TabItems>

        {variants.map((variant) => (
          <TabPanel key={variant.id} value={variant.id}>
            <pre className="flex gap-2 p-4 dark:bg-slate-950 overflow-auto">
              <span className="pointer-events-none">$</span>
              <code className="whitespace-normal text-black dark:text-slate-400">
                {variant.code}
              </code>
            </pre>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
}
