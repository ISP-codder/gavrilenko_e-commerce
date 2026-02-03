import React, { useState } from 'react'

function RegisterPage({ onRegister, onSwitchToLogin }) {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		password: '',
		confirmPassword: '',
		userType: 'buyer'
	})

	const [errors, setErrors] = useState({})

	const validateForm = () => {
		const newErrors = {}

		if (!formData.name.trim()) {
			newErrors.name = 'Имя обязательно'
		} else if (formData.name.length < 2) {
			newErrors.name = 'Имя должно быть не менее 2 символов'
		}

		if (!formData.email.trim()) {
			newErrors.email = 'Email обязателен'
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = 'Некорректный email'
		}

		if (!formData.password) {
			newErrors.password = 'Пароль обязателен'
		} else if (formData.password.length < 6) {
			newErrors.password = 'Пароль должен быть не менее 6 символов'
		}

		if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = 'Пароли не совпадают'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = e => {
		e.preventDefault()

		if (validateForm()) {
			onRegister(formData)
		}
	}

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({
			...prev,
			[name]: value
		}))

		// Очищаем ошибку при изменении поля
		if (errors[name]) {
			setErrors(prev => ({
				...prev,
				[name]: ''
			}))
		}
	}

	return (
		<div className='auth-page'>
			<div className='auth-container'>
				<h1 className='auth-title'>РЕГИСТРАЦИЯ</h1>
				<p className='auth-subtitle'>Создайте аккаунт для покупок или продаж</p>

				<form className='auth-form' onSubmit={handleSubmit}>
					<div className='form-group'>
						<label className='form-label'>Тип аккаунта</label>
						<div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
							<button
								type='button'
								className={`button ${formData.userType === 'buyer' ? '' : 'secondary'}`}
								onClick={() =>
									handleChange({ target: { name: 'userType', value: 'buyer' } })
								}
								style={{ flex: 1 }}>
								Покупатель
							</button>
							<button
								type='button'
								className={`button ${formData.userType === 'seller' ? '' : 'secondary'}`}
								onClick={() =>
									handleChange({
										target: { name: 'userType', value: 'seller' }
									})
								}
								style={{ flex: 1 }}>
								Продавец
							</button>
						</div>
					</div>

					<div className='form-group'>
						<label className='form-label'>Имя и Фамилия *</label>
						<input
							type='text'
							name='name'
							className='form-input'
							value={formData.name}
							onChange={handleChange}
							placeholder='Иван Иванов'
							required
						/>
						{errors.name && <div className='error-message'>{errors.name}</div>}
					</div>

					<div className='form-group'>
						<label className='form-label'>Email *</label>
						<input
							type='email'
							name='email'
							className='form-input'
							value={formData.email}
							onChange={handleChange}
							placeholder='ivan@example.com'
							required
						/>
						{errors.email && (
							<div className='error-message'>{errors.email}</div>
						)}
					</div>

					<div className='form-group'>
						<label className='form-label'>Пароль *</label>
						<input
							type='password'
							name='password'
							className='form-input'
							value={formData.password}
							onChange={handleChange}
							placeholder='Не менее 6 символов'
							required
						/>
						{errors.password && (
							<div className='error-message'>{errors.password}</div>
						)}
					</div>

					<div className='form-group'>
						<label className='form-label'>Подтвердите пароль *</label>
						<input
							type='password'
							name='confirmPassword'
							className='form-input'
							value={formData.confirmPassword}
							onChange={handleChange}
							placeholder='Повторите пароль'
							required
						/>
						{errors.confirmPassword && (
							<div className='error-message'>{errors.confirmPassword}</div>
						)}
					</div>

					<button type='submit' className='auth-button'>
						Зарегистрироваться
					</button>
				</form>

				<div className='auth-switch'>
					<span>Уже есть аккаунт? </span>
					<button className='switch-button' onClick={onSwitchToLogin}>
						Войти
					</button>
				</div>
			</div>
		</div>
	)
}

export default RegisterPage
