import React, { useState } from 'react'

function AuthModal({ type, onClose, onLogin, onRegister }) {
	const [isLogin, setIsLogin] = useState(true)
	const [formData, setFormData] = useState({
		email: '',
		password: '',
		name: ''
	})
	const [userType, setUserType] = useState(type || 'buyer')

	const handleSubmit = e => {
		e.preventDefault()
		if (isLogin) {
			onLogin(formData.email, formData.password, userType)
		} else {
			onRegister(formData.name, formData.email, formData.password, userType)
		}
	}

	const handleChange = e => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		})
	}

	return (
		<div className='modal-overlay' onClick={onClose}>
			<div className='modal' onClick={e => e.stopPropagation()}>
				<h2 className='modal-title'>
					{isLogin ? 'Вход' : 'Регистрация'}{' '}
					{userType === 'seller' ? 'продавца' : 'покупателя'}
				</h2>

				{!isLogin && (
					<div className='flex gap-2 mb-2'>
						<button
							className={`button ${userType === 'buyer' ? '' : 'secondary'}`}
							onClick={() => setUserType('buyer')}>
							Покупатель
						</button>
						<button
							className={`button ${userType === 'seller' ? '' : 'secondary'}`}
							onClick={() => setUserType('seller')}>
							Продавец
						</button>
					</div>
				)}

				<form onSubmit={handleSubmit}>
					{!isLogin && (
						<div className='form-group'>
							<label className='form-label'>Имя</label>
							<input
								type='text'
								name='name'
								className='form-input'
								value={formData.name}
								onChange={handleChange}
								required={!isLogin}
							/>
						</div>
					)}

					<div className='form-group'>
						<label className='form-label'>Email</label>
						<input
							type='email'
							name='email'
							className='form-input'
							value={formData.email}
							onChange={handleChange}
							required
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
							required
						/>
					</div>

					<button type='submit' className='button' style={{ width: '100%' }}>
						{isLogin ? 'Войти' : 'Зарегистрироваться'}
					</button>
				</form>

				<div className='text-center mt-4'>
					<button
						className='text-gray'
						onClick={() => setIsLogin(!isLogin)}
						style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
						{isLogin
							? 'Нет аккаунта? Зарегистрироваться'
							: 'Уже есть аккаунт? Войти'}
					</button>
				</div>

				<div className='text-center mt-2'>
					<button
						className='text-gray text-sm'
						onClick={onClose}
						style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
						Закрыть
					</button>
				</div>
			</div>
		</div>
	)
}

export default AuthModal
