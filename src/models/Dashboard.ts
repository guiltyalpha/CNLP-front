import { IProject } from "./ProjectsType";

export interface IButtonRenamingData {
  name:
    | "Claim"
    | "Success"
    | "Rejected"
    | "Failed"
    | "Waiting for Distribution";
  saleId: string | null;
}

export interface IAllocation {
  availableClaim: number;
  boughtAllocation: number;
  claimedAllocation: number;
  pricePerToken: number;
  nextClaimDate: string;
  previewImage: string;
  projectAddress: string;
  projectCurrency: string;
  projectName: string;
  saleId: string;
  tokenSymbol: string;
  isNFT: boolean;
}

export interface IAllocationsData {
  active: IAllocation[];
  finished: IAllocation[];
  list: IProject[];
}

export interface IStatusAllocation {
  value: number;
  name: "Active" | "Completed";
  type: "active" | "finished";
}

export interface IClaimedAllocation {
  saleId: number;
  wallet: string;
}
