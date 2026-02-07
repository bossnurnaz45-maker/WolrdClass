import './Head.css'
import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

function Header() {
    const location = useLocation()
    const isLoginPage = location.pathname === '/login'
    const [currentUser, setCurrentUser] = useState(null)

    useEffect(() => {
        const user = localStorage.getItem('currentUser')
        setCurrentUser(user ? JSON.parse(user) : null)
    }, [location])

    const handleScrollTo = (e, targetId) => {
        e.preventDefault()
        const element = document.getElementById(targetId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }
    return (
        <header className="header">
            <div className="header__wrapper">
                <nav className="header__nav header__nav--left">
                    <ul className="header__list">

                        <li className="header__item"><a
                            href="#about"
                            className='header__link'
                            onClick={(e) => handleScrollTo(e, 'about')}>
                            О клубе </a> </li>

                        <li className="header__item"> <a
                            href="#coach"
                            className='header__link'
                            onClick={(e) => handleScrollTo(e, 'coach')}
                        > Тренеры</a></li>

                        <li className="header__item"> <a
                            href="#schledule"
                            className='header__link'
                            onClick={(e) => handleScrollTo(e, 'schledule')}>Расписание</a></li>
                    </ul>
                </nav>

                <div className="header__logo">
                    <img className="header__logo-img" src="/logoWorldClass.jpg" alt="WorldClass Logo" />
                </div>

                <nav className="header__nav header__nav--right">
                    <ul className="header__list">
                        <li className="header__item"> <a
                            href="#price"
                            className='header__link'
                            onClick={(e) => handleScrollTo(e, 'price')}>Клубные карты</a></li>


                        <li className="header__item"> <a
                            href="#contacs"
                            className='header__link'
                            onClick={(e) => handleScrollTo(e, 'contacts')}>Контакты</a></li>



                        <li className="header__item">
                            {currentUser ? (
                                <Link
                                    to="/dashboard"
                                    className='header__link'>
                                    Личный кабинет
                                </Link>
                            ) : (
                                <Link
                                    to="/login"
                                    className='header__link'>
                                    Личный кабинет
                                </Link>
                            )}
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header
