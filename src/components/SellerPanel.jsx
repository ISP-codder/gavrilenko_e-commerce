import React, { useState } from 'react'
// Импортируем данные из mockData
import { categories, brands, cities } from '../mockData'

function SellerPanel({ user, onAddProduct, sellerProducts = [] }) {
	const [productData, setProductData] = useState({
		name: '',
		brand: '',
		price: '',
		category: '',
		description: '',
		material: '',
		madeIn: '',
		artisan: '',
		color: '',
		images: []
	})

	const [imagePreviews, setImagePreviews] = useState([])

	const handleChange = e => {
		const { name, value } = e.target
		setProductData(prev => ({
			...prev,
			[name]: value
		}))
	}

	const handleImageUpload = e => {
		const files = Array.from(e.target.files)

		// Создание preview для загруженных изображений
		const previews = files.map(file => {
			return URL.createObjectURL(file)
		})
		setImagePreviews(previews)

		// Для моковых данных используем placeholder изображения
		const mockImages = [
			'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop'
		]

		setProductData(prev => ({
			...prev,
			images: mockImages
		}))
	}

	const handleSubmit = e => {
		e.preventDefault()

		// Валидация
		if (
			!productData.name ||
			!productData.brand ||
			!productData.price ||
			!productData.category
		) {
			alert('Пожалуйста, заполните все обязательные поля')
			return
		}

		const newProduct = {
			id: Date.now(),
			...productData,
			price: parseInt(productData.price),
			rating: 0,
			reviewsCount: 0,
			questionsCount: 0,
			popularity: 50,
			releaseDate: new Date().toISOString().split('T')[0],
			reviews: [],
			sellerId: user.email,
			status: 'pending',
			type: productData.category // Используем категорию как тип
		}

		onAddProduct(newProduct)

		// Сброс формы
		setProductData({
			name: '',
			brand: '',
			price: '',
			category: '',
			description: '',
			material: '',
			madeIn: '',
			artisan: user.name, // По умолчанию - имя продавца
			color: '',
			images: []
		})
		setImagePreviews([])

		// Очистка URL preview
		imagePreviews.forEach(preview => URL.revokeObjectURL(preview))
	}

	const getStatusText = status => {
		switch (status) {
			case 'pending':
				return 'Проверяется'
			case 'active':
				return 'Продается'
			case 'sold':
				return 'Продано'
			default:
				return status
		}
	}

	const getStatusClass = status => {
		switch (status) {
			case 'pending':
				return 'status-pending'
			case 'active':
				return 'status-active'
			case 'sold':
				return 'status-sold'
			default:
				return ''
		}
	}

	return (
		<div className='seller-panel'>
			<h2>Добавить новый товар</h2>
			<p className='text-gray mb-4'>
				Заполните информацию о товаре для публикации
			</p>

			<form className='seller-form' onSubmit={handleSubmit}>
				<div className='form-row'>
					<div className='form-group'>
						<label className='form-label'>Название товара *</label>
						<input
							type='text'
							name='name'
							className='form-input'
							value={productData.name}
							onChange={handleChange}
							required
							placeholder='Например: Керамическая кружка ручной работы'
						/>
					</div>

					<div className='form-group'>
						<label className='form-label'>Мастерская / Бренд *</label>
						<select
							name='brand'
							className='filter-select'
							value={productData.brand}
							onChange={handleChange}
							required>
							<option value=''>Выберите бренд</option>
							{brands.map(brand => (
								<option key={brand} value={brand}>
									{brand}
								</option>
							))}
						</select>
					</div>
				</div>

				<div className='form-row'>
					<div className='form-group'>
						<label className='form-label'>Цена (руб) *</label>
						<input
							type='number'
							name='price'
							className='form-input'
							value={productData.price}
							onChange={handleChange}
							required
							min='1'
							placeholder='2500'
						/>
					</div>

					<div className='form-group'>
						<label className='form-label'>Категория *</label>
						<select
							name='category'
							className='filter-select'
							value={productData.category}
							onChange={handleChange}
							required>
							<option value=''>Выберите категорию</option>
							{categories.map(category => (
								<option key={category} value={category}>
									{category}
								</option>
							))}
						</select>
					</div>
				</div>

				<div className='form-group'>
					<label className='form-label'>Описание товара</label>
					<textarea
						name='description'
						className='form-input'
						value={productData.description}
						onChange={handleChange}
						rows='3'
						placeholder='Подробное описание товара, особенности изготовления, материалы...'
					/>
				</div>

				<div className='form-row'>
					<div className='form-group'>
						<label className='form-label'>Материал *</label>
						<select
							name='material'
							className='filter-select'
							value={productData.material}
							onChange={handleChange}
							required>
							<option value=''>Выберите материал</option>
							<option value='керамика'>Керамика</option>
							<option value='дерево'>Дерево</option>
							<option value='металл'>Металл</option>
							<option value='текстиль'>Текстиль</option>
							<option value='кожа'>Кожа</option>
							<option value='стекло'>Стекло</option>
							<option value='натуральные компоненты'>
								Натуральные компоненты
							</option>
						</select>
					</div>

					<div className='form-group'>
						<label className='form-label'>Город производства *</label>
						<select
							name='madeIn'
							className='filter-select'
							value={productData.madeIn}
							onChange={handleChange}
							required>
							<option value=''>Выберите город</option>
							{cities.map(city => (
								<option key={city} value={city}>
									{city}
								</option>
							))}
						</select>
					</div>
				</div>

				<div className='form-row'>
					<div className='form-group'>
						<label className='form-label'>Мастер (ваше имя)</label>
						<input
							type='text'
							name='artisan'
							className='form-input'
							value={productData.artisan || user.name}
							onChange={handleChange}
							placeholder={user.name}
						/>
					</div>

					<div className='form-group'>
						<label className='form-label'>Цвет</label>
						<input
							type='text'
							name='color'
							className='form-input'
							value={productData.color}
							onChange={handleChange}
							placeholder='белый с синей росписью'
						/>
					</div>
				</div>

				<div className='form-group'>
					<label className='form-label'>Изображения товара *</label>
					<div className='file-input'>
						<input
							type='file'
							multiple
							accept='image/*'
							onChange={handleImageUpload}
							required={imagePreviews.length === 0}
						/>
						<p>Нажмите для загрузки фотографий</p>
						<p className='text-xs text-gray'>
							Можно загрузить несколько изображений
						</p>
					</div>

					{imagePreviews.length > 0 && (
						<div className='preview-images'>
							{imagePreviews.map((preview, index) => (
								<img
									key={index}
									src={preview}
									alt={`Preview ${index + 1}`}
									className='preview-image'
								/>
							))}
						</div>
					)}
				</div>

				<button type='submit' className='button'>
					Разместить объявление
				</button>

				<p className='text-gray text-sm mt-2'>
					* После размещения объявление будет проверено администрацией в течение
					5 минут
				</p>
			</form>

			{sellerProducts.length > 0 && (
				<div className='seller-products'>
					<h3 className='mt-8 mb-4'>Мои объявления</h3>
					<div className='product-grid'>
						{sellerProducts.map(product => (
							<div key={product.id} className='product-card'>
								<img
									src={product.images[0]}
									alt={product.name}
									className='product-image'
								/>
								<div className='product-info'>
									<h4 className='product-title'>{product.name}</h4>
									<div className='product-brand'>{product.brand}</div>
									<div className='product-price'>
										{product.price.toLocaleString()} ₽
									</div>
									<div className='product-details'>
										<div>Категория: {product.type}</div>
										<div>
											Статус:
											<span
												className={`product-status ${getStatusClass(product.status)}`}>
												{getStatusText(product.status)}
											</span>
										</div>
										{product.status === 'pending' && (
											<div className='text-xs text-gray mt-2'>
												Объявление проверяется администрацией
											</div>
										)}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	)
}

export default SellerPanel
