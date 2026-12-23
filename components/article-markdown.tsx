"use client";

import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import styles from "@/components/article.module.css";

function extractText(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(extractText).join("");
  if (isValidElement<{ children?: ReactNode }>(children)) {
    return extractText(children.props.children);
  }
  return "";
}

async function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const t = useTranslations("AnimationSources");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(code);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <span>{language || "text"}</span>
        <button type="button" onClick={handleCopy} className={styles.copy}>
          <Icon icon={copied ? "lucide:check" : "lucide:copy"} width={14} height={14} />
          <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
        </button>
      </div>
      <SyntaxHighlighter
        language={!language || language === "prompt" ? "text" : language}
        style={oneDark}
        customStyle={{
          margin: 0,
          padding: "4px 16px 16px",
          borderRadius: 0,
          fontSize: "13.5px",
          lineHeight: "1.65",
        }}
        codeTagProps={{
          style: { background: "transparent", fontFamily: "var(--font-mono)", textShadow: "none" },
        }}
        wrapLongLines={language === "prompt"}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

function MermaidBlock({ chart }: { chart: string }) {
  const t = useTranslations("Blog");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const chartId = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let mounted = true;

    const renderChart = async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "loose" });
        const { svg: rendered } = await mermaid.render(chartId, chart);
        if (!mounted) return;
        setSvg(rendered);
        setError("");
      } catch {
        if (mounted) setError(t("diagramError"));
      }
    };

    void renderChart();
    return () => {
      mounted = false;
    };
  }, [chart, chartId, t]);

  if (error || !svg) {
    return <div className={styles.diagram}>{error || t("diagramLoading")}</div>;
  }

  return <div className={styles.diagram} dangerouslySetInnerHTML={{ __html: svg }} />;
}

function MarkdownImage({ src, alt }: { src?: string; alt?: string }) {
  if (!src || !/^(\/|https?:\/\/)/.test(src)) return null;

  return (
    <figure className={styles.figure}>
      <Image
        src={src}
        alt={alt ?? ""}
        width={1200}
        height={675}
        unoptimized={/\.(gif|svg)$/i.test(src)}
        sizes="(max-width: 768px) 100vw, 640px"
        loading="lazy"
      />
      {alt ? <figcaption>{alt}</figcaption> : null}
    </figure>
  );
}

export function ArticleMarkdown({
  markdown,
  slugify,
}: {
  markdown: string;
  slugify: (text: string) => string;
}) {
  // Some posts start at h3; lift them so the outline has no gap after the title.
  const outline = markdown.replace(/```[\s\S]*?```/g, "");
  const lift = !/^#{1,2}\s/m.test(outline);
  const Third = lift ? "h2" : "h3";
  const Fourth = lift ? "h3" : "h4";

  return (
    <div data-reveal-group className={styles.prose}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // The page header owns the only h1.
          h1: ({ children }) => <h2 id={slugify(extractText(children))}>{children}</h2>,
          h2: ({ children }) => <h2 id={slugify(extractText(children))}>{children}</h2>,
          h3: ({ children }) => <Third id={slugify(extractText(children))}>{children}</Third>,
          h4: ({ children }) => <Fourth id={slugify(extractText(children))}>{children}</Fourth>,
          p: ({ node, children }) => {
            const hasImage = node?.children.some(
              (child) => child.type === "element" && child.tagName === "img",
            );
            return hasImage ? <div>{children}</div> : <p>{children}</p>;
          },
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className={styles.table}>
              <table>{children}</table>
            </div>
          ),
          img: ({ src, alt }) => (
            <MarkdownImage src={typeof src === "string" ? src : undefined} alt={alt} />
          ),
          pre: ({ children }) => {
            const child = children as ReactElement<{ className?: string; children?: ReactNode }>;
            const language = /language-([\w-]+)/.exec(child.props.className ?? "")?.[1] ?? "";
            const code = extractText(child.props.children).replace(/\n$/, "");
            return language === "mermaid" ? (
              <MermaidBlock chart={code} />
            ) : (
              <CodeBlock code={code} language={language} />
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
