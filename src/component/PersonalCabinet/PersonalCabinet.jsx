import './PersonalCabinet.css'
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import BookingsList from '../BookingsList/BookingsList'
import { bookingAPI } from '../../services/api'
import { useNotification } from '../../hooks/useNotification'
import Notification from '../Notification/Notification'

function PersonalCabinet() {
    const navigate = useNavigate()
    const { notification, showNotification, hideNotification } = useNotification()
    const [currentUser, setCurrentUser] = useState(null)
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadData = async () => {
            const user = localStorage.getItem('currentUser')
            if (!user) {
                navigate('/login')
                return
            }

            const userData = JSON.parse(user)
            setCurrentUser(userData)

            try {
                const bookingsData = await bookingAPI.getAll()
                setBookings(bookingsData)
            } catch (error) {
                console.error('Ошибка загрузки данных:', error)
                showNotification('Ошибка загрузки данных', 'error')
            } finally {
                setLoading(false)
            }
        }

        loadData()
    }, [navigate])

    const handleLogout = () => {
        localStorage.removeItem('currentUser')
        localStorage.removeItem('token')
        navigate('/login')
    }

    const refreshData = async () => {
        if (currentUser) {
            try {
                const bookingsData = await bookingAPI.getAll()
                setBookings(bookingsData)
            } catch (error) {
                console.error('Ошибка обновления данных:', error)
            }
        }
    }

    if (!currentUser || loading) {
        return (
            <div className="personal-cabinet">
                <div className="personal-cabinet__loading">Загрузка...</div>
            </div>
        )
    }

    const now = new Date()
    const activeBookings = bookings.filter(b => {
        if (b.status !== 'active') return false
        const bookingDate = new Date(b.date)
        return bookingDate >= now
    })

    return (
        <div className="personal-cabinet">
            <aside className="personal-cabinet__sidebar">
                <div className="personal-cabinet__logo">
                    <h2 className="personal-cabinet__logo-text">
                        <span className="personal-cabinet__logo-main">World Class</span>
                        <span className="personal-cabinet__logo-sub">ботанический</span>
                    </h2>
                </div>


                <Link to="/" className="personal-cabinet__home-button">
                    <ion-icon name="home-outline"></ion-icon>
                    <span>На главную</span>
                </Link>

                <button className="personal-cabinet__logout" onClick={handleLogout}>
                    <ion-icon name="log-out-outline"></ion-icon>
                    <span>Выйти</span>
                </button>
            </aside>

            <main className="personal-cabinet__main">
                <div className="personal-cabinet__dashboard">
                    <div className="personal-cabinet__header">
                        <div>
                            <h1 className="personal-cabinet__greeting">Добро пожаловать, {currentUser.email}!</h1>
                            <p className="personal-cabinet__date">
                                {new Date().toLocaleDateString('ru-RU', { 
                                    weekday: 'long', 
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="personal-cabinet__recent-bookings">
                        <h3 className="personal-cabinet__section-title">Ближайшие тренировки</h3>
                        <BookingsList 
                            bookings={activeBookings} 
                            onCancel={refreshData}
                            showAll={true}
                            showNotification={showNotification}
                        />
                    </div>
                </div>
            </main>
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

export default PersonalCabinet

