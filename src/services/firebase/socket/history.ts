import { doc, onSnapshot } from "firebase/firestore";
import { APP_DB } from "../index";

// /user/lipM1AJlVOdesdQU8fkaz438Dym1

export const connectLiveHistorySum = (callback:(totals: Record<string, number>)=>void, uid:string) => {
  const link = doc(APP_DB, "user", uid);
  const unsubscribe = onSnapshot(
    link,
    (doc) => {
      const data = doc.data();
      const totals: Record<string, number> = {};
      if (data?.totalsByCurrency && typeof data.totalsByCurrency === 'object') {
        for (const [currency, value] of Object.entries(data.totalsByCurrency)) {
          if (typeof value === 'number' && Number.isFinite(value)) totals[currency] = value;
        }
      }
      if (typeof data?.sum === 'number' && Number.isFinite(data.sum)) {
        totals.UAH = (totals.UAH ?? 0) + data.sum;
      }
      callback(totals)
    },
    (error) => console.error('Unable to load order totals:', error)
  );

  return unsubscribe
}