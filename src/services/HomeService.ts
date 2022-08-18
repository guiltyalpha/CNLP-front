import { api } from "@services";
import { IPartner, IProjects, IHeroSectionData } from "@models";

export class HomeService {
  public static getProjects(): Promise<IProjects[]> {
    return api.get("project");
  }

  public static getHeroSection(): Promise<IHeroSectionData[]> {
    return api.get("main");
  }

  public static getPartners(): Promise<IPartner[]> {
    return api.get("partners");
  }
}
