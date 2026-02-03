import React from 'react'

function Header({
	user,
	onLogout,
	onSellerPanel,
	onCartClick,
	cartCount,
	onHomeClick
}) {
	return (
		<header className='header'>
			<div className='logo' onClick={onHomeClick}>
				LOCAL.PRO
			</div>
			<nav className='nav'>
				{user ? (
					<>
						<span className='text-gray text-sm'>Привет, {user.name}</span>
						{user.type === 'seller' && (
							<button className='nav-button' onClick={onSellerPanel}>
								Продавцу
							</button>
						)}
						{user.type === 'buyer' && (
							<button className='nav-button cart' onClick={onCartClick}>
								Корзина {cartCount > 0 && `(${cartCount})`}
							</button>
						)}
						<button className='nav-button' onClick={onLogout}>
							Выйти
						</button>
					</>
				) : null}
			</nav>
		</header>
	)
}

export default Header
