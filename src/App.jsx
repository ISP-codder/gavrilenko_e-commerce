import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import SellerPanel from './components/SellerPanel'
import Cart from './components/Cart'
import { products, initialUsers } from './mockData'
import './styles.css'

function App() {
	const [currentPage, setCurrentPage] = useState('login')
	const [selectedProduct, setSelectedProduct] = useState(null)
	const [filteredProducts, setFilteredProducts] = useState(products)
	const [user, setUser] = useState(null)
	const [allProducts, setAllProducts] = useState(products)
	const [notification, setNotification] = useState(null)
	const [users, setUsers] = useState(initialUsers)
	const [cart, setCart] = useState([])

	const [filters, setFilters] = useState({
		sortBy: 'popularity',
		minPrice: '',
		maxPrice: '',
		category: '',
		material: ''
	})

	// Загрузка корзины из localStorage
	useEffect(() => {
		const savedCart = localStorage.getItem('cart')
		if (savedCart) {
			setCart(JSON.parse(savedCart))
		}

		const savedUsers = localStorage.getItem('users')
		if (savedUsers) {
			setUsers(JSON.parse(savedUsers))
		} else {
			localStorage.setItem('users', JSON.stringify(initialUsers))
		}
	}, [])

	// Сохранение корзины в localStorage
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart))
	}, [cart])

	// Показываем уведомление
	const showNotification = (message, type = 'info') => {
		setNotification({ message, type })
		setTimeout(() => setNotification(null), 5000)
	}

	// Валидация и вход
	const handleLogin = (email, password) => {
		const foundUser = users.find(
			u => u.email === email && u.password === password
		)

		if (foundUser) {
			setUser(foundUser)
			setCurrentPage('home')
			showNotification(`Добро пожаловать, ${foundUser.name}!`, 'success')
		} else {
			showNotification('Неверный email или пароль', 'error')
		}
	}

	// Регистрация
	const handleRegister = formData => {
		const { email, password, name, userType } = formData

		// Проверяем, существует ли пользователь
		const existingUser = users.find(u => u.email === email)
		if (existingUser) {
			showNotification('Пользователь с таким email уже существует', 'error')
			return
		}

		// Создаем нового пользователя
		const newUser = {
			email,
			password,
			name,
			type: userType
		}

		const updatedUsers = [...users, newUser]
		setUsers(updatedUsers)
		localStorage.setItem('users', JSON.stringify(updatedUsers))

		setUser(newUser)
		setCurrentPage('home')
		showNotification(
			`Регистрация успешна! Добро пожаловать, ${name}!`,
			'success'
		)
	}

	// Выход из системы
	const handleLogout = () => {
		setUser(null)
		setCurrentPage('login')
		showNotification('Вы вышли из системы', 'info')
	}

	// Добавление товара продавцом
	const handleAddProduct = newProduct => {
		const productWithDefaults = {
			...newProduct,
			id: Date.now(),
			rating: 0,
			reviewsCount: 0,
			questionsCount: 0,
			popularity: 50,
			releaseDate: new Date().toISOString().split('T')[0],
			reviews: [],
			status: 'pending'
		}

		setAllProducts(prev => [productWithDefaults, ...prev])
		setFilteredProducts(prev => [productWithDefaults, ...prev])

		showNotification(
			'Администрация проверяет ваше объявление. Обычно это занимает 5 минут.',
			'info'
		)

		// Через 5 минут меняем статус на "active"
		setTimeout(() => {
			setAllProducts(prev =>
				prev.map(p =>
					p.id === productWithDefaults.id ? { ...p, status: 'active' } : p
				)
			)
			setFilteredProducts(prev =>
				prev.map(p =>
					p.id === productWithDefaults.id ? { ...p, status: 'active' } : p
				)
			)
			showNotification(
				`Объявление "${productWithDefaults.name}" одобрено и теперь активно!`,
				'success'
			)
		}, 300000)
	}

	// Добавление товара в корзину
	const addToCart = product => {
		if (user?.type !== 'buyer') {
			showNotification(
				'Только покупатели могут добавлять товары в корзину',
				'error'
			)
			return
		}

		const existingItem = cart.find(item => item.id === product.id)

		if (existingItem) {
			setCart(
				cart.map(item =>
					item.id === product.id
						? { ...item, quantity: item.quantity + 1 }
						: item
				)
			)
			showNotification(`Товар "${product.name}" добавлен в корзину`, 'success')
		} else {
			setCart([...cart, { ...product, quantity: 1 }])
			showNotification(`Товар "${product.name}" добавлен в корзину`, 'success')
		}
	}

	// Обновление количества товара в корзине
	const updateCartQuantity = (productId, quantity) => {
		setCart(
			cart.map(item => (item.id === productId ? { ...item, quantity } : item))
		)
	}

	// Удаление товара из корзины
	const removeFromCart = productId => {
		setCart(cart.filter(item => item.id !== productId))
		showNotification('Товар удален из корзины', 'info')
	}

	// Оформление заказа
	const handleCheckout = () => {
		if (cart.length === 0) return

		showNotification('Заказ оформлен! Спасибо за покупку.', 'success')
		setCart([])
		setCurrentPage('home')
	}

	// Фильтрация и сортировка товаров
	useEffect(() => {
		let result = [...allProducts]

		// Покупатель видит только активные товары, продавец видит все свои товары
		if (user?.type === 'buyer') {
			result = result.filter(p => p.status === 'active')
		} else if (user?.type === 'seller') {
			result = result.filter(p => p.sellerId === user.email)
		}

		// Фильтрация по цене
		if (filters.minPrice) {
			result = result.filter(p => p.price >= Number(filters.minPrice))
		}
		if (filters.maxPrice) {
			result = result.filter(p => p.price <= Number(filters.maxPrice))
		}

		// Фильтрация по категории
		if (filters.category) {
			result = result.filter(p => p.type === filters.category)
		}

		// Фильтрация по материалу
		if (filters.material) {
			result = result.filter(p => p.material === filters.material)
		}

		// Сортировка
		switch (filters.sortBy) {
			case 'price_asc':
				result.sort((a, b) => a.price - b.price)
				break
			case 'price_desc':
				result.sort((a, b) => b.price - a.price)
				break
			case 'date_desc':
				result.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
				break
			case 'rating_desc':
				result.sort((a, b) => b.rating - a.rating)
				break
			default: // popularity
				result.sort((a, b) => b.popularity - a.popularity)
		}

		setFilteredProducts(result)
	}, [filters, allProducts, user])

	const handleProductClick = product => {
		setSelectedProduct(product)
		setCurrentPage('product')
	}

	const handleBackToHome = () => {
		setCurrentPage('home')
		setSelectedProduct(null)
	}

	const handleFilterChange = (filterName, value) => {
		setFilters(prev => ({
			...prev,
			[filterName]: value
		}))
	}

	const handleClearFilters = () => {
		setFilters({
			sortBy: 'popularity',
			minPrice: '',
			maxPrice: '',
			category: '',
			material: ''
		})
		showNotification('Фильтры сброшены', 'info')
	}

	const handleSellerPanel = () => {
		setCurrentPage('seller')
	}

	const handleCartClick = () => {
		if (user?.type !== 'buyer') {
			showNotification('Только покупатели могут просматривать корзину', 'error')
			return
		}
		setCurrentPage('cart')
	}

	const handleSwitchToRegister = () => {
		setCurrentPage('register')
	}

	const handleSwitchToLogin = () => {
		setCurrentPage('login')
	}

	const handleHomeClick = () => {
		setCurrentPage('home')
	}

	// Получаем товары продавца
	const sellerProducts = allProducts.filter(p => p.sellerId === user?.email)

	return (
		<div className='app'>
			{currentPage !== 'login' && currentPage !== 'register' && (
				<Header
					user={user}
					onLogout={handleLogout}
					onSellerPanel={handleSellerPanel}
					onCartClick={handleCartClick}
					cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
					onHomeClick={handleHomeClick}
				/>
			)}

			{notification && (
				<div className={`notification`}>{notification.message}</div>
			)}

			{currentPage === 'login' ? (
				<LoginPage
					onLogin={handleLogin}
					onSwitchToRegister={handleSwitchToRegister}
				/>
			) : currentPage === 'register' ? (
				<RegisterPage
					onRegister={handleRegister}
					onSwitchToLogin={handleSwitchToLogin}
				/>
			) : currentPage === 'home' ? (
				<Home
					products={filteredProducts}
					filters={filters}
					onFilterChange={handleFilterChange}
					onClearFilters={handleClearFilters}
					onProductClick={handleProductClick}
					user={user}
					onSellerPanel={handleSellerPanel}
				/>
			) : currentPage === 'product' ? (
				<ProductPage
					product={selectedProduct}
					onBack={handleBackToHome}
					user={user}
					onAddToCart={addToCart}
				/>
			) : currentPage === 'seller' ? (
				<div className='main-content'>
					<div className='flex items-center justify-between mb-4'>
						<button className='back-button' onClick={handleBackToHome}>
							← Назад к товарам
						</button>
						<h1>Панель продавца</h1>
					</div>
					<SellerPanel
						user={user}
						onAddProduct={handleAddProduct}
						sellerProducts={sellerProducts}
					/>
				</div>
			) : currentPage === 'cart' ? (
				<div className='main-content'>
					<Cart
						cartItems={cart}
						onUpdateQuantity={updateCartQuantity}
						onRemoveItem={removeFromCart}
						onCheckout={handleCheckout}
						onBack={handleBackToHome}
					/>
				</div>
			) : null}
		</div>
	)
}

export default App
