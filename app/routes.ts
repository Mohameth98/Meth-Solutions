import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("../src/pages/Home/Home.tsx"),
  route("about", "../src/pages/About/About.tsx"),
  route("projects", "../src/pages/Projects/Projects.tsx"),
  route("services", "../src/pages/Services/Services.tsx"),
  route("blog", "../src/pages/Blog/Blog.tsx"),
  route("contact", "../src/pages/Contact/Contact.tsx"),
] satisfies RouteConfig;
