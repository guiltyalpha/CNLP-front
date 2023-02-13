export interface IFilterItem {
  id: number;
  title: string;
  status: boolean;
  category?: string;
}

export interface IFilterData {
  id: number;
  title: string;
  items: IFilterItem[];
}

export const enum EButtonLocation {
  START = "start",
  END = "end",
}
