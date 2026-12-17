import type{ historyI } from "../../../types/types";

export interface historyStateI{
  history: historyI[]
  totals: Record<string, number>
}
export interface historyArchiveArgsI{
  uid: string,
  purchaseID: string
}

