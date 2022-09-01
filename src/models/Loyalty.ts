export type TLoyaltyTask = "quest" | "suggestion" | "social interaction" | "refer friend" | "visit site";

export interface ILoyaltyTask {
  title: TLoyaltyTask
  size: number
}