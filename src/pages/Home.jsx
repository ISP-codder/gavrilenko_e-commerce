import React from 'react'
import FilterBar from '../components/FilterBar'
import ProductList from '../components/ProductList'

function Home({
	products,
	filters,
	onFilterChange,
	onClearFilters,
	onProductClick,
	user,
	onSellerPanel
}) {
	return (
		<div className='main-content'>
			<div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4'>
				<div>
					<h1
						style={{
							fontSize: '1.3rem',
							fontWeight: '700',
							marginBottom: '0.2rem'
						}}>
						LOCAL.PRO
					</h1>
					<p className='text-gray' style={{ fontSize: '0.8rem' }}>
						Товары от локальных производителей
					</p>
				</div>

				{user?.type === 'seller' && (
					<button
						className='button'
						onClick={onSellerPanel}
						style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
						+ Добавить товар
					</button>
				)}
			</div>

			<FilterBar
				filters={filters}
				onFilterChange={onFilterChange}
				onClearFilters={onClearFilters}
			/>

			{products.length > 0 ? (
				<ProductList products={products} onProductClick={onProductClick} />
			) : (
				<div className='text-center py-8'>
					<p className='text-gray' style={{ fontSize: '0.9rem' }}>
						Товары не найдены
					</p>
					<button
						className='button mt-3'
						onClick={onClearFilters}
						style={{ fontSize: '0.8rem' }}>
						Сбросить фильтры
					</button>
				</div>
			)}
		</div>
	)
}

export default Home
