import type { Settings } from "./type";

export const defaultSettings: Omit<Settings, 'isAdmin'> = {
  bgbg: "rgba(255,255,255)",
  name: "shop",
  namecolor: "rgba(255,242,242)",
  namefontSize: "30",
  pricecolor: "black",
  pricefontSize: "24",
  currency: "UAH",
};
