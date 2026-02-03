import React, { useState } from 'react'

function LoginPage({ onLogin, onSwitchToRegister }) {
	const [formData, setFormData] = useState({
		email: '',
		password: ''
	})

	const [error, setError] = useState('')

	const handleSubmit = e => {
		e.preventDefault()

		if (!formData.email.trim()) {
			setError('Введите email')
			return
		}

		if (!formData.password) {
			setError('Введите пароль')
			return
		}

		onLogin(formData.email, formData.password)
	}

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({
			...prev,
			[name]: value
		}))
		setError('')
	}

	return (
		<div className='auth-page'>
			<div className='auth-container'>
				<h1 className='auth-title'>LOCAL.PRO</h1>
				<p className='auth-subtitle'>Товары от локальных производителей</p>

				<form className='auth-form' onSubmit={handleSubmit}>
					<div className='form-group'>
						<label className='form-label'>Email</label>
						<input
							type='email'
							name='email'
							className='form-input'
							value={formData.email}
							onChange={handleChange}
							placeholder='email@example.com'
						/>
					</div>

					<div className='form-group'>
						<label className='form-label'>Пароль</label>
						<input
							type='password'
							name='password'
							className='form-input'
							value={formData.password}
							onChange={handleChange}
							placeholder='••••••'
						/>
					</div>

					{error && <div className='error-message'>{error}</div>}

					<button type='submit' className='auth-button'>
						Войти
					</button>
				</form>

				<div className='auth-switch'>
					<span>Нет аккаунта?</span>
					<button className='switch-button' onClick={onSwitchToRegister}>
						Зарегистрироваться
					</button>
				</div>
			</div>
		</div>
	)
}

export default LoginPage
