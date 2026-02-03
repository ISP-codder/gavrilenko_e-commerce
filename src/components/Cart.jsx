import React from 'react'

function Cart({
	cartItems,
	onUpdateQuantity,
	onRemoveItem,
	onCheckout,
	onBack
}) {
	const total = cartItems.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0
	)
	const delivery = total > 5000 ? 0 : 500

	const handleQuantityChange = (itemId, change) => {
		const item = cartItems.find(item => item.id === itemId)
		if (item) {
			const newQuantity = item.quantity + change
			if (newQuantity >= 1) {
				onUpdateQuantity(itemId, newQuantity)
			}
		}
	}

	if (cartItems.length === 0) {
		return (
			<div className='cart-page'>
				<button className='back-button' onClick={onBack}>
					← Назад
				</button>
				<div className='empty-cart'>
					<div className='empty-cart-icon'>🛒</div>
					<h3 style={{ marginBottom: '0.3rem' }}>Корзина пуста</h3>
					<p className='text-gray' style={{ fontSize: '0.8rem' }}>
						Добавьте товары из каталога
					</p>
					<button className='button mt-3' onClick={onBack}>
						К товарам
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className='cart-page'>
			<button className='back-button' onClick={onBack}>
				← Назад
			</button>
			<h2 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Корзина</h2>

			<div className='cart-items'>
				{cartItems.map(item => (
					<div key={item.id} className='cart-item'>
						<img
							src={item.images[0]}
							alt={item.name}
							className='cart-item-image'
						/>
						<div className='cart-item-details'>
							<h3 className='cart-item-title'>{item.name}</h3>
							<div className='cart-item-price'>
								{item.price.toLocaleString()} ₽
							</div>
						</div>
						<div className='cart-item-quantity'>
							<button
								className='quantity-button'
								onClick={() => handleQuantityChange(item.id, -1)}>
								-
							</button>
							<span style={{ minWidth: '24px', textAlign: 'center' }}>
								{item.quantity}
							</span>
							<button
								className='quantity-button'
								onClick={() => handleQuantityChange(item.id, 1)}>
								+
							</button>
							<button
								className='remove-button'
								onClick={() => onRemoveItem(item.id)}>
								Удалить
							</button>
						</div>
					</div>
				))}
			</div>

			<div className='cart-summary'>
				<div
					style={{
						display: 'flex',
						justifyContent: 'space-between',
						marginBottom: '0.3rem'
					}}>
					<span style={{ fontSize: '0.9rem' }}>Товары:</span>
					<span style={{ fontSize: '0.9rem' }}>{total.toLocaleString()} ₽</span>
				</div>
				<div
					style={{
						display: 'flex',
						justifyContent: 'space-between',
						marginBottom: '0.3rem'
					}}>
					<span style={{ fontSize: '0.9rem' }}>Доставка:</span>
					<span style={{ fontSize: '0.9rem' }}>
						{delivery === 0 ? 'Бесплатно' : '500 ₽'}
					</span>
				</div>
				<div className='cart-total'>
					Итого: {(total + delivery).toLocaleString()} ₽
				</div>
				<button className='button checkout-button' onClick={onCheckout}>
					Оформить заказ
				</button>
			</div>
		</div>
	)
}

export default Cart
