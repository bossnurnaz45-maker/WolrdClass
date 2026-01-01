import './Coach.css'
import { useState } from 'react'

function Coach() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const slidesToShow = 3

    const coaches = [
        { id: 1, name: 'Ethan', img: '/coach1.jpg', info: 'Базовый тренер', age: 28, exp: 'Специалист по функциональному тренингу и мобильности. Бывший игрок студенческой футбольной лиги NCAA (позиция — running back). После травмы колена ушёл в фитнес и стал помогать атлетам восстанавливаться и становиться сильнее.' },
        { id: 2, name: 'Noah', img: '/coach2.jpg', info: 'Опытный тренер', age: 31, exp: 'Эксперт по похудению и рекомпозиции тела. В прошлом — чемпион штата Калифорния по плаванию на 200 м баттерфляем. Известен жёсткой дисциплиной в работе и впечатляющими «до/после» результатами клиентов.' },
        { id: 3, name: 'Olivia', img: '/coach3.jpg', info: 'Базовый тренер', age: 20, exp: 'Тренер по спортивной подготовке. В прошлом — легкоатлетка, победительница чемпионата США среди юниоров по бегу на 400 м с барьерами. Работает с атлетами по взрывной силе, скорости и выносливости.' },
        { id: 4, name: 'Mason', img: '/coach4.jpg', info: 'Опытный тренер', age: 27, exp: 'Молодой и энергичный тренер по силовым тренировкам. Бывший борец вольного стиля, серебряный призёр чемпионата колледжей в Техасе. Хорошо работает с новичками и теми, кто хочет набрать мышечную массу.' },
        { id: 5, name: 'Logan', img: '/coach5.jpg', info: 'Эксперт', age: 35, exp: 'Мастер-тренер и наставник для других коучей. В прошлом профессиональный боксёр, чемпион Среднего Запада США в категории до 80 кг. 20 лет тренирует людей и до сих пор иногда ведёт боксёрские спарринги для клуба.' },
        { id: 6, name: 'Liam', img: '/coach6.jpg', info: 'Базовый тренер', age: 30, exp: 'Главный тренер тренажёрного зала. 10+ лет в индустрии. Раньше профессионально занимался кроссфитом, участвовал в CrossFit Games регионального уровня. Отлично строит команду и программы для подготовки спортсменов.' }
    ]

    const maxIndex = Math.max(0, coaches.length - slidesToShow)

    const nextSlide = () => {
        setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0))
    }

    return (
        <section className="coach">
            <div className="coach__container">
                <h1 className="coach__title">Наши Тренера</h1>
                <div className="coach__slider">
                    <button
                        className="coach__button coach__button--prev"
                        onClick={prevSlide}
                        disabled={currentIndex === 0}
                        aria-label="Предыдущий слайд"
                    >
                        ‹
                    </button>
                    <div className="coach__wrapper">
                        <div
                            className="coach__content"
                            style={{
                                transform: `translateX(-${currentIndex * (384 + 20)}px)`
                            }}
                        >
                            {coaches.map((coach) => (
                                <div key={coach.id} className="coach__card">
                                    <img className="coach__card-image" src={coach.img} alt={coach.name} />
                                    <div className="coach__card-info">
                                        <h2 className="coach__card-name">{coach.name}</h2>
                                        <p className="coach__card-age">Возраст: {coach.age}</p>
                                        <p className="coach__card-exp">{coach.exp}</p>
                                        <p className="coach__card-info-text">{coach.info}</p>
                                        <a href="#" className="coach__card-link">
                                            Записаться
                                            <span className="material-symbols-outlined">
                                                arrow_right_alt
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button
                        className="coach__button coach__button--next"
                        onClick={nextSlide}
                        disabled={currentIndex >= maxIndex}
                        aria-label="Следующий слайд"
                    >
                        ›
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Coach
