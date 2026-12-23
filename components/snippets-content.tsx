"use client";

import { useState } from "react";
import { PageHeader, tabClass } from "@/components/ui/primitives";
import type { Snippet } from "@/data/snippets";

type SnippetsContentProps = {
  snippets: Snippet[];
  categories: string[];
};

function extractCode(markdown: string) {
  const match = /```\w*\n([\s\S]*?)```/.exec(markdown);
  return match ? match[1].trim() : markdown;
}

export function SnippetsContent({ snippets, categories }: SnippetsContentProps) {
  const [selected, setSelected] = useState("All");
  const filtered =
    selected === "All" ? snippets : snippets.filter((item) => item.category === selected);

  return (
    <div>
      <PageHeader
        title="Kod parçacıkları"
        description="Sıkça kullandığım, tekrar kullanılabilir kod parçacıkları."
      />
      <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-line">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={category === selected}
            onClick={() => setSelected(category)}
            className={tabClass(category === selected)}
          >
            {category}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-10 text-[15px] text-muted-foreground">
          Bu kategoride henüz snippet bulunmuyor.
        </p>
      ) : (
        <ul className="mt-10 flex flex-col gap-12">
          {filtered.map((snippet) => (
            <li key={snippet.slug}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[17px] font-semibold tracking-[-0.015em]">{snippet.title}</h2>
                <span className="font-mono text-[12.5px] text-muted-foreground">
                  {snippet.language || "code"}
                </span>
              </div>
              <p className="mt-1 text-[15px] text-muted-foreground">{snippet.description}</p>
              <pre className="mt-3 overflow-x-auto rounded-[12px] bg-panel p-4 font-mono text-[13px] leading-6">
                <code>{extractCode(snippet.markdown)}</code>
              </pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
