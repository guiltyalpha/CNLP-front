import { ELinks } from "./Links";
import { t } from "@lingui/macro";

export interface IHomeHeroSectionData {
  createdAt: string;
  description: string;
  linkTitle: string;
  image: string;
  projectId: number;
  projectName: string;
  priorityNumber: number;
  status: boolean;
  updatedAt: string;
}

export interface IEcosystemItem {
  id: number;
  title: string;
  description: string;
  status: "active" | "new" | "soon";
  type: "self" | "redirect";
  statusText: string;
  path?: string;
  icon?: string;
}
