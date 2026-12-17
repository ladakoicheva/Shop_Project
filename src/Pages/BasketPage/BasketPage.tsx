import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BasketProductCard from "./BasketProductCard/BasketProductCard";
import style from './BasketPage.module.css';
import { saveHistory } from "../../services/firebase/db/history";
import { useAppDispatch } from "../../redux/type";
import { v4 as uuidv4 } from "uuid";
import {
  addToBasket,
  deleteFromBasket,
  resetBasket,
} from "../../redux/basket/basket";
import { getHistoryBasketUpdate } from "../../redux/history/history";
import type { productI } from "../../../types/types";
import { useAppSelector } from "../../redux/type";
import type { historyI } from "../../../types/types";
import { convector } from "../../utils/convector";


import { NoFound } from "../../uix/NoFound";


export default function BasketPage() {
  const { user} = useAppSelector((s) => s.auth)
  const basket = useAppSelector((s) => s.basket.data);
  const {settings,rates} = useAppSelector((s)=>s.auth)
  const dispatch = useAppDispatch();
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const basketsArr:Array<{ count: number, product: productI }> = useMemo(() => Object.values(basket), [basket]);
  const isEmpty = basketsArr.length == 0 ? true : false;
  console.log('render page')

  const total = useMemo<number | null>(() => {
    let cents = 0;
    for (const el of basketsArr) {
      const price = convector(settings.currency, el.product.currency, el.product.price, rates);
      if (price === null) return null;
      cents += Math.round(price * 100) * el.count;
    }
    return cents / 100;
  }, [basketsArr, settings.currency, rates])

  const memoCards = useMemo(() => {
       return basketsArr.map((el) => <li key={el.product.id}>
        <BasketProductCard data={el} currency={settings.currency} rates={rates} deleteFromBasket={() => dispatch(deleteFromBasket(el.product))} addToBasket={() => dispatch(addToBasket(el.product))} />
        </li>)
  },[basketsArr, settings.currency, rates, dispatch])

  const onSave = async () => {
    const id = uuidv4()
    if (!user?.uid || total === null || isSaving) return;
    setIsSaving(true);
    setSaveError('');
    const productsData = basketsArr.map((el) => {
      return {
        price: el.product.price,
        currency: el.product.currency,
        img: el.product.img,
        name: el.product.name,
        id: el.product.id,
        count: el.count,
    
      }
    })
    const data:historyI  = {
      id:id,
      isArchived:false,
      date: Date.now(),
      totalSum: total,
      currency: settings.currency,
      discount: 0,
      products: productsData
    };
    const res = await saveHistory(data, user.uid, id)

    if (res.ok) {
      dispatch(resetBasket());
      dispatch(getHistoryBasketUpdate(data))
    } else {
      setSaveError('Unable to place order. Please try again.');
      console.error('Unable to save order:', res.e);
    }
    setIsSaving(false);
  }
  if (isEmpty) return <NoFound type="basket" actionLabel="Browse Products" actionTo="/" />;

  return (
    <div className={style.basketContainer}>
      <ul className={style.wrapper}>
        {memoCards}
      </ul>
      <div className={style.totalContainer}>
        <h2 className={style.totalTitle}>Total: {total === null ? 'Exchange rate unavailable' : `${total.toFixed(2)} ${settings.currency}`}</h2>
        {saveError && <p role="alert">{saveError}</p>}
        <div className={style.actionButtons}>
          <Link className={style.continueBtn} to={user?.uid ? `/products/${user.uid}` : "/add"}>Continue shopping</Link>
          <button className={style.buyBtn} onClick={onSave} disabled={total === null || isSaving}>{isSaving ? 'Placing order...' : 'Place order'}</button>
        </div>
      </div>
    </div>
  )
}










