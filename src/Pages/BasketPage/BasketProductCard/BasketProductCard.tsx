import style from './BasketProductCard.module.css'
import type { productI } from '../../../../types/types'
import { ImageProduct } from '../../../utils/Image'
import { convector } from '../../../utils/convector'

type props = {
  data: {count:number,product:productI},
  deleteFromBasket:()=>void,
  addToBasket:()=>void,
  currency: string,
  rates: { [rate: string]: number },
  
}


function BasketProductCard({ data, deleteFromBasket, addToBasket, currency, rates }: props) {
  const unitPrice = convector(currency, data.product.currency, data.product.price, rates);

  return (
    <article className={style.basketProductCard}>
      <div className={style.basketProductCard__wrapper}>
        
        {/* Left Image Section */}
        <div className={style.imageContainer}>
          <div className={style.basketProductCard__image}>
            <ImageProduct src={data.product.img!} alt="productImg" className="" />
          </div>
        </div>

        {/* Middle Content Section */}
        <div className={style.middleContent}>
          <h3 className={style.productName}>{data.product.name}</h3>
          <p className={style.sellerText}>Seller: {data.product.category || "Shop"}</p>
          <div className={style.bonusBadge}>
            <svg className={style.bonusIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="2" y="4" width="20" height="16" rx="2" strokeWidth="2"/>
              <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeWidth="2"/>
            </svg>
            <span className={style.bonusText}>+5% bonus</span>
          </div>
        </div>

        {/* Quantity Control Section */}
        <div className={style.quantitySection}>
          <div className={style.basketBtn}>
            <button onClick={deleteFromBasket}>-</button>
            <span className={style.countValue}>{data.count}</span>
            <button onClick={addToBasket}>+</button>
          </div>
        </div>

        {/* Right Price Section */}
        <div className={style.priceSection}>
          <span className={style.currentPrice}>{unitPrice === null ? 'Exchange rate unavailable' : `${(unitPrice * data.count).toFixed(2)} ${currency}`}</span>
        </div>

      </div>
    </article>
  )
}

export default BasketProductCard
