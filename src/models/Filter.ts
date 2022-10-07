export interface IFilterItem {
  id: number
  title: string
  status: boolean
}

export interface IFilterData {
  id: number
  title: string
  items: IFilterItem[]
}
