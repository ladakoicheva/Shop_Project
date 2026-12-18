import style from '../../Components/ProductCard/ProductCard.module.css'
import { styleConfig, type styleConfigE } from './type'
import { typeStyleE } from './type'
import { ImageProduct } from '../../utils/Image'

 const keyStyle = {
  topBG: 'topBG',
  bottomBG: 'bottomBG',
  priceColor: 'priceColor',
  nameColor: 'nameColor'
}

type props = {
  openStyle:(keys:styleConfigE[], type: typeStyleE)=>void
  getStyle:(name:string)=>string[]
}

export default function ExampleProductCard({ openStyle, getStyle }:props) {
 
  
  const [colorName, fontSizeName] = getStyle('name');
  const [colorPrice, fontSizePrice] = getStyle('price');
  const [bgColor] = getStyle('bg');
  const nameStyle = { color: colorName, '--configured-font-size': `${fontSizeName}px` };
  const priceStyle = { width: 'fit-content', color: colorPrice, '--configured-font-size': `${fontSizePrice}px` };

  return (
    <>
      <article className={style.productCard} style={{ maxWidth: '240px', background: bgColor }} >
        <div
          onClick={() => {
            const s = styleConfig.bg
            openStyle([s], typeStyleE.bg)
          }}
          className={style.img} slot={keyStyle.topBG} >
          <ImageProduct src='https://img.joomcdn.net/7395a4bf7ca6e4e56be137088a9ce9deb834c1e0_original.jpeg' alt="example product" slot={keyStyle.topBG} />
          <span className={style.inStockSpan} style={{ color: 'green' }} slot={keyStyle.topBG}> ◉ in Stock</span>
        </div>

        <div  slot={keyStyle.bottomBG}>

          <div style={{ width: 'fit-content' }} slot={keyStyle.nameColor} className={style.product}>
            <h3 onClick={() => {
              
              openStyle([styleConfig.color, styleConfig.fontSize], typeStyleE.name
              )
            }} style={nameStyle} slot={keyStyle.nameColor}>Product name</h3>
          </div>

          <section className={style.info} slot={keyStyle.bottomBG}>
            <div slot={keyStyle.bottomBG} className={style.buyInfo} style={{ width: 'fit-content' }}>
              <h2 style={priceStyle} slot={keyStyle.priceColor} onClick={() => {
             
                openStyle([styleConfig.color, styleConfig.fontSize], typeStyleE.price)
              }}> 200 USD</h2>
            </div>

          </section>

        </div>

      </article>

    </>
  )
}

// const openName = () => {
//   setStyle({
//     isOpen: true,
//     types: ['color', 'fontSize'],
//     datas: ['#000000', '16'],
//     title: ['Цвет текста', 'Размер текста']
//   })
// }