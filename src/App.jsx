import './App.css'
import { NavLink, Route, Routes } from 'react-router'
import HomePage from './HomePage'
import CatalogPage from './CatalogPage'
import ProductPage from './ProductPage'
import ProfilePage from './ProfilePage'
import NotFoundPage from './NotFoundPage'
import PrivateRoute from './PrivateRoute'
import { useState } from 'react'


function App() {
const [isLogged, setIsLogged] = useState(false)
const handleClickToAutorize = ()=>setIsLogged(true)
const handleClickToDeautorize = ()=>setIsLogged(false)

  return (
    <>
      <h1>React router</h1>
      {isLogged?<p>Вы авторизованы</p>:<p>Вы не авторизованы</p>}
      <button onClick={handleClickToAutorize}>Войти!</button>
      <button onClick={handleClickToDeautorize}>Выйти!</button>
      <nav>
        <NavLink to={'/'}>Домашняя</NavLink>
        <NavLink to={'/catalog'}>Каталог</NavLink>
        <NavLink to={'/product/:id'}>Страница продукта</NavLink>
        <NavLink to={'/profile'}>Страница профиля</NavLink>
      </nav>

      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/catalog' element={<CatalogPage />}></Route>
        <Route path='/product/:id' element={<ProductPage />}></Route>
        <Route path='/profile' element={
          <PrivateRoute isLoggedIn={isLogged}>
            <ProfilePage />
          </PrivateRoute>}>
          </Route>
        <Route path='*' element={<NotFoundPage />}></Route>
      </Routes>


    </>
  )
}

export default App
