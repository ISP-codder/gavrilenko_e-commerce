import React from 'react'
import ProductCard from './ProductCard'

function ProductList({ products, onProductClick }) {
	return (
		<div className='product-grid'>
			{products.map(product => (
				<ProductCard
					key={product.id}
					product={product}
					onClick={onProductClick}
				/>
			))}
		</div>
	)
}

export default ProductList
