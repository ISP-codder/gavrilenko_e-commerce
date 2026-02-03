import React from 'react'
import ProductDetail from '../components/ProductDetail'

function ProductPage({ product, onBack }) {
	return (
		<div className='main-content'>
			<ProductDetail product={product} onBack={onBack} />
		</div>
	)
}

export default ProductPage
