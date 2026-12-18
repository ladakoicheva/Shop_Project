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
    const priceStyle = {
        color: finalColor,
        '--configured-font-size': `${style.pricefontSize}px`,
    };

    return (
        <h2 style={priceStyle}>{priceText === null ? 'Exchange rate unavailable' : `${priceText.toFixed(2)} ${currency}`} </h2>
    )
}
