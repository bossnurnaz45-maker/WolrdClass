import './Login.css'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { authAPI } from '../../services/api'
import { useNotification } from '../../hooks/useNotification'
import Notification from '../Notification/Notification'

function Login() {
    const navigate = useNavigate()
    const { notification, showNotification, hideNotification } = useNotification()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await authAPI.login(formData.email, formData.password)
            
            localStorage.setItem('token', response.token)
            localStorage.setItem('currentUser', JSON.stringify(response.user))
            
            showNotification('Вход выполнен успешно!', 'success')
            setTimeout(() => {
                navigate('/dashboard')
            }, 3000)
        } catch (error) {
            showNotification(error.message || 'Неверный email или пароль!', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-page">
            <div className="login-page__blob"></div>
            <div className="login-page__wrapper">
                <form className="login-page__form" onSubmit={handleSubmit}>
                    <h2 className="login-page__title">Login</h2>
                    <div className="login-page__input-box">
                        <span className="login-page__icon"><ion-icon name="mail"></ion-icon></span>
                        <input 
                            className="login-page__input" 
                            type="email" 
                            name="email"
                            value={formData.email} 
                            onChange={handleChange}
                            placeholder=" "
                            autoComplete="off"
                            required 
                        />
                        <label className="login-page__label">Email</label>
                    </div>

                    <div className="login-page__input-box">
                        <span className="login-page__icon"><ion-icon name="lock-closed"></ion-icon></span>
                        <input 
                            className="login-page__input" 
                            type={showPassword ? 'text' : 'password'} 
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder=" "
                            autoComplete="off"
                            required 
                        />
                        <label className="login-page__label">Password</label>
                        <span 
                            className="login-page__password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <ion-icon name={showPassword ? 'eye-off-outline' : 'eye-outline'}></ion-icon>
                        </span>
                    </div>

                   

                    <button className="login-page__button" type="submit" disabled={loading}>
                        {loading ? 'Вход...' : 'Login'}
                    </button>
                    <div className="login-page__register-link">
                        <p className="login-page__register-text">Нету аккаунта? <Link className="login-page__register-link-item" to="/register">Register</Link></p>
                    </div>
                </form>
            </div>

            <Link to='/' className='login-page__back-button'>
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

export default Login
