import React from 'react'
import PhotoGallery from './PhotoGallery'
import ReviewSection from './ReviewSection'

function ProductDetail({ product, onBack, user, onAddToCart }) {
	const handleAddToCart = () => {
		if (user?.type !== 'buyer') {
			alert('Только покупатели могут добавлять товары в корзину')
			return
		}
		onAddToCart(product)
	}

	return (
		<div className='product-detail-page'>
			<button className='nav-button' onClick={onBack}>
				← Назад к товарам
			</button>

			<div className='product-header'>
				<PhotoGallery images={product.images} />

				<div className='product-sidebar'>
					<h1 className='product-detail-title'>{product.name}</h1>
					<div className='product-detail-brand'>
						{product.brand}
						<span className='local-badge'>ЛОКАЛЬНЫЙ</span>
					</div>

					<div className='product-detail-rating'>
						<span className='rating-stars'>★★★★★</span>
						<span>
							{product.rating} ⭐ {product.reviewsCount} отзывов
						</span>
					</div>

					<div className='product-detail-price'>
						{product.price.toLocaleString()} ₽
					</div>

					<p className='product-description'>{product.description}</p>

					<div className='product-specs'>
						<div className='spec-item'>
							<span className='spec-label'>Мастер:</span>
							<span className='spec-value'>{product.artisan}</span>
						</div>
						<div className='spec-item'>
							<span className='spec-label'>Город:</span>
							<span className='spec-value'>{product.madeIn}</span>
						</div>
						<div className='spec-item'>
							<span className='spec-label'>Категория:</span>
							<span className='spec-value'>{product.type}</span>
						</div>
						<div className='spec-item'>
							<span className='spec-label'>Материал:</span>
							<span className='spec-value'>{product.material}</span>
						</div>
						<div className='spec-item'>
							<span className='spec-label'>Цвет:</span>
							<span className='spec-value'>{product.color}</span>
						</div>
						<div className='spec-item'>
							<span className='spec-label'>Создано:</span>
							<span className='spec-value'>{product.releaseDate}</span>
						</div>
					</div>

					{user?.type === 'buyer' ? (
						<button className='add-to-cart-btn' onClick={handleAddToCart}>
							Добавить в корзину
						</button>
					) : user ? (
						<p className='text-gray text-sm mt-2'>
							Только покупатели могут добавлять товары в корзину
						</p>
					) : (
						<p className='text-gray text-sm mt-2'>
							Войдите как покупатель, чтобы добавить товар в корзину
						</p>
					)}
				</div>
			</div>

			<ReviewSection reviews={product.reviews} />
		</div>
	)
}

export default ProductDetail
