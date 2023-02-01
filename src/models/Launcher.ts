export interface ILauncherFilterItem {
  id: number;
  title: string;
  status: boolean;
}

export interface ILauncherFilterTypes {
  category: ILauncherFilterItem[];
  status: ILauncherFilterItem[];
  network: ILauncherFilterItem[];
}
