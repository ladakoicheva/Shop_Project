import { convector } from "../../utils/convector"
import type { settingsI } from "../../../types/types"
import type { productI } from "../../../types/types"

type props = {
  style: settingsI,
  product: productI,
  rates: { [rate: string]:number },
  currency: string
}

export default function Price({ product, rates, style, currency }: props) {
    const priceText = convector(currency, product.currency, product.price, rates);
    const finalColor = style.pricecolor === 'black' ? 'var(--text-primary)' : style.pricecolor;

    return (
        <h2 style={{color:finalColor,fontSize:`${style.pricefontSize}px`}}>{priceText === null ? 'Exchange rate unavailable' : `${priceText.toFixed(2)} ${currency}`} </h2>
    )
}
