export interface IDropListParams {
  placeholder?: string;
  selectedValue?: any;
  items: IDropListItem[];
  className?: string;
  onSelected: (value: any) => void;
}

export interface IDropListItem {
  name: string;
  value: any;
  img: string;
}
