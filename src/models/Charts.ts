export interface ChartInfo {
  total: string | number;
  data: ChartData[];
}

export interface ChartData {
  name: string;
  value: number;
}
