import './Head.css'

function Header() {
    return (
        <header className="header">
            <div className="header__wrapper">
                <nav className="header__nav header__nav--left">
                    <ul className="header__list">
                        <li className="header__item">О клубе</li>
                        <li className="header__item">Групповые программы</li>
                        <li className="header__item">Расписание</li>
                    </ul>
                </nav>

                <div className="header__logo">
                    <img className="header__logo-img" src="/logoWorldClass.jpg" alt="WorldClass Logo" />
                </div>

                <nav className="header__nav header__nav--right">
                    <ul className="header__list">
                        <li className="header__item">Тренеры</li>
                        <li className="header__item">Клубные карты</li>
                        <li className="header__item">Контакты</li>
                        <li className="header__item">Личный кабинет</li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header
