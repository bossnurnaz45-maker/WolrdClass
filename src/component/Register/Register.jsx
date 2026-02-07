import './Register.css'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { authAPI } from '../../services/api'
import { useNotification } from '../../hooks/useNotification'
import Notification from '../Notification/Notification'

function Register() {
    const navigate = useNavigate()
    const { notification, showNotification, hideNotification } = useNotification()
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [showPasswordHint, setShowPasswordHint] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (formData.password !== formData.confirmPassword) {
            showNotification('Пароли не совпадают!', 'error')
            return
        }

        if (formData.password.length < 8) {
            showNotification('Пароль должен содержать минимум 8 символов!', 'error')
            return
        }

        if (!/[A-Z]/.test(formData.password)) {
            showNotification('Пароль должен содержать хотя бы одну заглавную букву!', 'error')
            return
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
            showNotification('Пароль должен содержать хотя бы один специальный символ!', 'error')
            return
        }

        setLoading(true)

        try {
            await authAPI.register(formData.email, formData.password)
            showNotification('Регистрация успешна! Теперь вы можете войти.', 'success')
            setTimeout(() => {
                navigate('/login')
            }, 3000)
        } catch (error) {
            showNotification(error.message || 'Ошибка регистрации', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="register-page">
            <div className="register-page__blob"></div>
            <div className="register-page__wrapper">
                <form className="register-page__form" onSubmit={handleSubmit}>
                    <h2 className="register-page__title">Register</h2>
                    
                    <div className="register-page__input-box">
                        <span className="register-page__icon"><ion-icon name="mail"></ion-icon></span>
                        <input 
                            className="register-page__input" 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder=" "
                            autoComplete="off"
                            required 
                        />
                        <label className="register-page__label">Email</label>
                    </div>

                    <div className="register-page__input-box register-page__input-box--password">
                        <span className="register-page__icon"><ion-icon name="lock-closed"></ion-icon></span>
                        <input 
                            className="register-page__input" 
                            type={showPassword ? 'text' : 'password'} 
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={() => setShowPasswordHint(true)}
                            onBlur={() => setShowPasswordHint(false)}
                            placeholder=" "
                            autoComplete="new-password"
                            required 
                        />
                        <label className="register-page__label">Password</label>
                        <span 
                            className="register-page__password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <ion-icon name={showPassword ? 'eye-off-outline' : 'eye-outline'}></ion-icon>
                        </span>
                        {showPasswordHint && (
                            <div className="register-page__password-hint">
                                <p className="register-page__password-hint-title">Требования к паролю:</p>
                                <ul className="register-page__password-hint-list">
                                    <li className={formData.password.length >= 8 ? 'register-page__password-hint-item--valid' : ''}>
                                        Минимум 8 символов
                                    </li>
                                    <li className={/[A-Z]/.test(formData.password) ? 'register-page__password-hint-item--valid' : ''}>
                                        Хотя бы одна заглавная буква
                                    </li>
                                    <li className={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'register-page__password-hint-item--valid' : ''}>
                                        Хотя бы один специальный символ
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>

                    <div className="register-page__input-box">
                        <span className="register-page__icon"><ion-icon name="lock-closed"></ion-icon></span>
                        <input 
                            className="register-page__input" 
                            type={showConfirmPassword ? 'text' : 'password'} 
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder=" "
                            autoComplete="new-password"
                            required 
                        />
                        <label className="register-page__label">Подтвердите Password</label>
                        <span 
                            className="register-page__password-toggle"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            <ion-icon name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}></ion-icon>
                        </span>
                    </div>

                    <button className="register-page__button" type='submit' disabled={loading}>
                        {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                    </button>
                    <div className="register-page__login-link">
                        <p className="register-page__login-text">Уже есть аккаунт? <Link className="register-page__login-link-item" to="/login">Войти</Link></p>
                    </div>
                </form>
            </div>

            <Link to='/' className='register-page__back-button'>
                <ion-icon name="arrow-back"></ion-icon>
            </Link>
            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={hideNotification}
                />
            )}
        </div>
    )
}

export default Register