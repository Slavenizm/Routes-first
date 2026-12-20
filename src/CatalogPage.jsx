import { products } from "./products"
import { Link } from "react-router"

function CatalogPage() {
  return <>
    <ul>
      {
        products.map((item) => <Link to={`/product/${item.id}`}><li key={item.id}>
          <img src={item.image} alt={item.name} />
          <p>Наименование:{item.name}</p>
          <p>Категория:{item.category}
          </p>
          <p>Цена:{item.price}
          </p>
          <p>Описание:{item.description}
          </p>
        </li></Link>)

      }  </ul>

  </>

}

export default CatalogPage