import { listAnimationSources } from "@/data/animation-sources";
import { isNewsletterCategory } from "@/data/blog";
import { listBlogDetails } from "@/data/blog-detail";
import { listProjectCaseStudies } from "@/data/project-case-studies";
import { SITE_URL, getLocalizedUrl } from "@/lib/seo";
import type { AgentDocument, AgentSkill } from "./types";

/** Everything site-specific about agent access lives here. */
export const AGENT_SITE = {
  url: SITE_URL,
  host: "www.poyrazavsever.com",
  name: "Poyraz Avsever",
  mcpName: "com.poyrazavsever.www/content",
  version: "1.0.0",
  description: "Search and read Poyraz Avsever's articles, projects and newsletter.",
  exampleQueries: [
    "find Poyraz Avsever's article about undoing a wrong git commit",
    "what was Poyraz Avsever's role in Commit Kingdom",
  ],
};

const PAGES = [
  ["/about", "About", "Education, experience, certificates and background."],
  ["/blog", "Blog", "Technical articles, mostly in Turkish."],
  ["/agenda", "Weekly agenda", "Issues of the Yazılıma Dair newsletter."],
  ["/projects", "Projects", "Products, client work and open source projects."],
  ["/technologies", "Technologies", "Languages, frameworks and tools in use."],
  ["/media-kit", "Media kit", "Audience figures and sponsorship formats."],
  ["/links", "Links", "Social profiles and resources."],
  ["/contact", "Contact", "How to get in touch."],
] as const;

export async function listAgentDocuments(): Promise<AgentDocument[]> {
  const [posts, sources] = await Promise.all([listBlogDetails(), listAnimationSources()]);

  return [
    ...PAGES.map(([path, title, description]) => ({
      url: getLocalizedUrl("en", path),
      title,
      description,
      text: "",
      lang: "en",
    })),
    ...(["en", "tr"] as const).flatMap((locale) =>
      listProjectCaseStudies(locale).map((project) => ({
        url: getLocalizedUrl(locale, `/projects/${project.slug}`),
        title: project.title,
        description: project.summary,
        text: [
          project.role,
          project.team,
          ...project.overview,
          project.problem,
          project.solution,
          ...project.decisions.map((item) => `${item.title}: ${item.description}`),
          ...project.timeline.map((entry) => `${entry.date}: ${entry.text}`),
          ...project.limits,
        ]
          .filter(Boolean)
          .join("\n"),
        lang: locale,
      })),
    ),
    ...posts.map((post) => ({
      url: getLocalizedUrl(
        post.lang,
        `/${isNewsletterCategory(post.category) ? "agenda" : "blog"}/${post.slug}`,
      ),
      title: post.title,
      description: post.excerpt,
      text: post.markdown,
      lang: post.lang,
      date: post.date,
    })),
    ...sources.map((source) => ({
      url: getLocalizedUrl(source.lang, `/animation-sources/${source.slug}`),
      title: source.title,
      description: source.excerpt,
      text: source.markdown,
      lang: source.lang,
      date: source.date,
    })),
  ];
}

export const AGENT_SKILLS: AgentSkill[] = [
  {
    name: "read-poyraz-avsever",
    description:
      "Find and cite Poyraz Avsever's articles, newsletter issues and project case studies. Use when a question is about Poyraz Avsever or content published on poyrazavsever.com.",
    body: `# Read Poyraz Avsever's site

1. For a short profile with roles, products and links, read ${SITE_URL}/llms.txt.
2. To find a page, request ${SITE_URL}/.well-known/search?q={query}. Most articles are in Turkish, so try Turkish keywords as well.
3. To read a page as Markdown, request its normal URL with the header \`Accept: text/markdown\`.
4. MCP clients can connect to ${SITE_URL}/mcp and use \`search_site\` and \`read_page\`. No sign-in is needed.

Cite the normal page URL. Keep dates and roles as written: Targiz and Tudi Daily are team products, Commit Kingdom is a solo product. If a fact is not on the site, say so instead of guessing.
`,
  },
];
