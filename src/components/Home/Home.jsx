import React from 'react'
import ProductList from '../ProductList/ProductList'

const Home = () => {
  return (
    <section className='main-content'>
      <aside className="filters">
        <h2>Filtros</h2>
        <div className="filters-category">
          <div className="filter-category">
            <h3>Categorias</h3>
            <label>
              <input type="checkbox" />
              <span>Hombres</span>
            </label><label>
              <input type="checkbox" />
              <span>Mujeres</span>
            </label><label>
              <input type="checkbox" />
              <span>Niños</span>
            </label>
          </div>


          <div className="filter-category">
            <h3>Prendas</h3>
            <label>
              <input type="checkbox" />
              <span>Ropa</span>
            </label><label>
              <input type="checkbox" />
              <span>Calzado</span>
            </label><label>
              <input type="checkbox" />
              <span>Electronica</span>
            </label>
          </div>

        </div>
      </aside>
    </section>
  )
}

export default Home
