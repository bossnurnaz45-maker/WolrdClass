import './Price.css'
import { useState } from 'react'

function Price() {
    const [activeTab, setActiveTab] = useState(1)

    const tabs = [
        {
            id: 1,
            title: '3 месяц',
            category: '48 330 ₸ в месяц',
            name: '144 990 ₸',
            description: '2 бесплатных гостевых визита ',
            freeze:'Заморозка на 15 дней',
            image: '/cardPicture1.jpg'
        },
        {
            id: 2,
            title: '6 месяц',
            category: '32 498 ₸ в месяц',
            name: '194 990 ₸',
            description: '3 бесплатных гостевых визита ',
            freeze:'Заморозка на 30 дней',
            image: '/cardPicture2.jpg'
        },
        {
            id: 3,
            title: '12 месяцев',
            category: '22 916 ₸ в месяц',
            name: '274 990 ₸',
            description: '5 бесплатных гостевых визитов ',
            freeze:'Заморозка на 1 месяц',
            image: '/cardPicture3.jpg'
        }
    ]

    return (
        <section className="price">
            <div className="price__container">
                <div className="price__header">
                    <h2 className="price__title">Выберите свой абонемент</h2>
                    <p className="price__subtitle">В каждом абонементе есть бесплатные гостевые для друзей</p>
                </div>

                <div className="price__wrapper">
                    <div className="price__tabs">
                        <div className="price__buttons-wrapper">
                            <div className="price__buttons" role="tablist">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        id={`tab-${tab.id}`}
                                        className={`price__button ${activeTab === tab.id ? 'price__button--active' : ''}`}
                                        onClick={() => setActiveTab(tab.id)}
                                        role="tab"
                                        aria-selected={activeTab === tab.id}
                                        aria-controls={`tabpanel-${tab.id}`}
                                    >
                                        {tab.title}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="price__panels-wrapper">
                            <div className="price__panels">
                                {tabs.map((tab) => (
                                    <article
                                        key={tab.id}
                                        id={`tabpanel-${tab.id}`}
                                        className={`price__panel ${activeTab === tab.id ? 'price__panel--active' : ''}`}
                                        role="tabpanel"
                                        aria-labelledby={`tab-${tab.id}`}
                                    >
                                        <figure className="price__panel-image">
                                            <img 
                                                src={tab.image} 
                                                alt={tab.name}
                                                className="price__image"
                                            />
                                        </figure>
                                        <div className="price__panel-content">
                                            <div className="price__panel-header">
                                                <header>
                                                    <div className="price__category">{tab.category}</div>
                                                    <h1 className="price__panel-title">{tab.name}</h1>
                                                </header>
                                            </div>
                                            <div className="price__description">{tab.description}</div>
                                            <div className="price__freeze">{tab.freeze}</div>
                                            <div className="price__read-more">
                                                <a href="#0" className="price__link">Купить -&gt;</a>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Price
