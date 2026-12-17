import { useAppSelector } from '../redux/type';
import { useEffect } from 'react';
import { useAppDispatch } from '../redux/type';
import { updateRates } from '../redux/auth/auth';
// import { connectLiveSetting } from '../services/firebase/socket/setting';


export const LocalStorageComponent = () => {
  const basket = useAppSelector((s) => s.basket.data);
  const { currency } = useAppSelector((s) => s.auth.settings)

 
  const dispatch = useAppDispatch()

  
  
  
   useEffect(() => {
      localStorage.setItem('basket', JSON.stringify(basket))
   }, [basket])
  
  useEffect(() => {
     const controller = new AbortController();
     dispatch(updateRates({}));
     const getRates = async () => {
      try {
        const res = await fetch(`https://open.er-api.com/v6/latest/${currency}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`Exchange rate request failed: ${res.status}`);
        const data = await res.json();
        const ratesObj = { UAH: data.rates?.UAH, USD: data.rates?.USD };
        if (data.result !== 'success' || !Object.values(ratesObj).every((rate) => typeof rate === 'number' && Number.isFinite(rate) && rate > 0)) {
          throw new Error('Invalid exchange rates');
        }
        if (!controller.signal.aborted) dispatch(updateRates(ratesObj));
        } catch (e) {
          if (!controller.signal.aborted) console.error('Unable to load exchange rates:', e);
        }
    
      }
        getRates();
        
  
    return () => controller.abort();
  }, [currency, dispatch])
  


  
    
  return null;
}
