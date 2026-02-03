import React from 'react'

function ProductCard({ product, onClick }) {
	// Укороченное описание
	const shortDescription =
		product.description.length > 80
			? product.description.substring(0, 80) + '...'
			: product.description

	return (
		<div className='product-card' onClick={() => onClick(product)}>
			<img
				src={product.images[0]}
				alt={product.name}
				className='product-image'
			/>
			<div className='product-info'>
				<h3 className='product-title'>{product.name}</h3>
				<div className='product-brand'>
					{product.brand}
					<span className='local-badge'>ЛОКАЛЬНЫЙ</span>
				</div>
				<div className='product-rating'>
					<span className='rating-stars'>★★★★★</span>
					<span>{product.rating}</span>
					<span className='text-gray'>({product.reviewsCount})</span>
				</div>
				<div className='product-price'>{product.price.toLocaleString()} ₽</div>
				<div className='text-gray text-sm mt-1'>{shortDescription}</div>
			</div>
		</div>
	)
}

export default ProductCard
