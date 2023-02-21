import { ELinks } from "./Links";

export interface IMenuLink {
  id: number;
  path: string;
  title: string;
  disabled: boolean;
  type: "self" | "redirect" | "reopen";
}

export const PRODUCTS_LINKS: IMenuLink[] = [
  {
    id: 1,
    path: "/alpha-launcher",
    title: "AlphaLauncher",
    disabled: false,
    type: "self",
  },
  {
    id: 4,
    path: "/dashboard",
    title: "Launcher Dashboard",
    disabled: false,
    type: "self",
  },
  {
    id: 3,
    path: "/quest?page=1&trending=trending&status=active",
    title: "AlphaQuest",
    disabled: false,
    type: "self",
  },
];

export const KNOWLEDGE_BASE_LINKS: IMenuLink[] = [
  {
    id: 3,
    path: process.env.REACT_APP_BLOG_HOST || "/",
    title: "Blog",
    disabled: false,
    type: "reopen",
  },
  {
    id: 5,
    path: ELinks.youtube,
    title: "Videos",
    disabled: false,
    type: "redirect",
  },
  {
    id: 1,
    path: ELinks.alphaLabs,
    title: "AlphaLabs",
    disabled: false,
    type: "redirect",
  },
];
