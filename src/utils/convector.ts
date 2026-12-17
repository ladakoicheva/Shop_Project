// const USD : number = 44;
// export const getUSDtoUAN = (usd : number) : number => Math.round(usd * USD);
// export const getUANtoUSD = (uan: number): number => Math.round(uan / USD);

/////////////////////////
export const convector = (baseCurrency:string, convertFromCurrency: string,  amount: number,  ratesObj: { [rate: string]: number }):number | null => {
  if (!Number.isFinite(amount)) return null;
  if (baseCurrency === convertFromCurrency) return +amount.toFixed(2);
  const toRate = ratesObj[baseCurrency];
  const fromRate = ratesObj[convertFromCurrency];
  if (!Number.isFinite(toRate) || !Number.isFinite(fromRate) || toRate <= 0 || fromRate <= 0) return null;
  const value = amount * (toRate / fromRate);
  if (!Number.isFinite(value)) return null;
  return +value.toFixed(2);
}