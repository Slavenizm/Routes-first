import { useNavigate, useParams } from "react-router"

function ProductPage() {
  const navigate = useNavigate()
  const handleClickNavigate = ()=>{
    navigate('/catalog')
  }
      const {id}=useParams()


  return <>
  <h2>Товар с id:{id}</h2>
  <button onClick={handleClickNavigate}>Назад в каталог</button>
  </>

}

export default ProductPage