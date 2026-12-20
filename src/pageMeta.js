// Page titles and descriptions for search engines and link previews.
// Used by the app at runtime and by the build, which writes them into
// each page's HTML so crawlers see them without running JavaScript.

export const SITE_URL = "https://yashphalle.com";
export const SITE_NAME = "Yash Phalle";
export const DEFAULT_DESCRIPTION =
  "ML Engineer at Tesla | AI + Robotics | MS AI at Northeastern | Research: AIMES Lab, DAL and IISc Bangalore";

export const PAGES = {
  "/": {
    title: "Yash Phalle | ML Engineer at Tesla, AI and Robotics",
    description: DEFAULT_DESCRIPTION,
  },
  "/experience": {
    title: "Experience | Yash Phalle",
    description:
      "Yash Phalle's work at Tesla, research at Northeastern's Dependable Autonomy Lab, AIMES Lab and IISc Bangalore, and robotics internships.",
  },
  "/projects": {
    title: "Projects | Yash Phalle",
    description:
      "Robotics, reinforcement learning and autonomous driving projects by Yash Phalle, from CARLA self-driving stacks to soccer highlight generation.",
  },
  "/blogs": {
    title: "Blog | Yash Phalle",
    description:
      "Posts by Yash Phalle on autonomous vehicles, robotics and machine learning.",
  },
  "/gallery": {
    title: "Gallery | Yash Phalle",
    description:
      "Photos from Yash Phalle's robotics competitions, research and events.",
  },
  "/contact": {
    title: "Contact | Yash Phalle",
    description: "Get in touch with Yash Phalle, ML Engineer at Tesla.",
  },
  "/education": {
    title: "Education | Yash Phalle",
    description:
      "Yash Phalle's MS in Artificial Intelligence at Northeastern University, B.Tech from VIIT Pune, and certifications.",
  },
};

const clip = (text, n = 158) =>
  text.length > n ? text.slice(0, n - 1).trimEnd() + "…" : text;

// projects: [{ slug, title, description }]
export function metaFor(pathname, projects = []) {
  let path = (pathname || "/").replace(/\/+$/, "") || "/";
  if (path === "/home") path = "/";
  const match = path.match(/^\/project\/([^/]+)$/);
  if (match) {
    const project = projects.find((p) => p.slug === match[1]);
    if (project) {
      return {
        path,
        title: `${project.title} | Yash Phalle`,
        description: clip(project.description || DEFAULT_DESCRIPTION),
      };
    }
  }
  const page = PAGES[path] || PAGES["/"];
  return { path: PAGES[path] ? path : "/", ...page };
}

export const canonicalUrl = (path) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
