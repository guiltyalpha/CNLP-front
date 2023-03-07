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
    path: "/quest",
    title: "AlphaQuest",
    disabled: false,
    type: "self",
  },
];
