import './Contacts.css'
import { useEffect, useRef } from 'react'

function Contacts() {
    const mapRef = useRef(null)

    useEffect(() => {
        let map = null

        const initMap = () => {
            if (!mapRef.current) {
                return
            }

            if (!window.ymaps) {
                return
            }

            window.ymaps.ready(() => {
                try {
                    const defaultCoords = [51.1694, 71.4491]

                    map = new window.ymaps.Map(mapRef.current, {
                        center: defaultCoords,
                        zoom: 16,
                        controls: ['zoomControl', 'typeSelector', 'fullscreenControl']
                    })

                    const placemark = new window.ymaps.Placemark(
                        defaultCoords,
                        {
                            balloonContent: 'World Class Ботанический<br>ул. Орынбор, 14а, Астана'
                        },
                        {
                            preset: 'islands#blueDotIcon'
                        }
                    )

                    map.geoObjects.add(placemark)

                    window.ymaps.geocode('Астана, ул. Орынбор, 14а').then((res) => {
                        const firstGeoObject = res.geoObjects.get(0)
                        if (firstGeoObject && map) {
                            const exactCoords = firstGeoObject.geometry.getCoordinates()
                            map.setCenter(exactCoords, 17)
                            
                            map.geoObjects.removeAll()
                            const newPlacemark = new window.ymaps.Placemark(
                                exactCoords,
                                {
                                    balloonContent: 'World Class Ботанический<br>ул. Орынбор, 14а, Астана'
                                },
                                {
                                    preset: 'islands#blueDotIcon'
                                }
                            )
                            map.geoObjects.add(newPlacemark)
                        }
                    }).catch((error) => {
                        console.log('Геокодирование не удалось:', error)
                    })
                } catch (error) {
                    console.error('Ошибка инициализации карты:', error)
                }
            })
        }

        if (window.ymaps) {
            setTimeout(initMap, 100)
        } else {
            const checkYmaps = setInterval(() => {
                if (window.ymaps) {
                    clearInterval(checkYmaps)
                    setTimeout(initMap, 100)
                }
            }, 100)

            setTimeout(() => {
                clearInterval(checkYmaps)
            }, 10000)
        }

        return () => {
            if (map) {
                map.destroy()
            }
        }
    }, [])

    return (
        <section className="contacts">
            <div className="contacts__map-wrapper">
                <div ref={mapRef} className="contacts__map"></div>
                
                <div className="contacts__overlay">
                    <h2 className="contacts__title">Контакты</h2>
                    <div className="contacts__info">
                        <p className="contacts__address">
                            ул. Орынбор, 14а, Астана (район Ботанического Сада)
                        </p>
                        <p className="contacts__phone">
                            +7 701 048 20 20
                        </p>
                        <p className="contacts__email">
                            sales_botanic@worldclass.kz
                        </p>
                    </div>
                    <div className="contacts__social">
                        <a href="#" className="contacts__social-icon" aria-label="Instagram">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </a>
                        <a href="#" className="contacts__social-icon" aria-label="Email">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                            </svg>
                        </a>
                        <a href="#" className="contacts__social-icon" aria-label="Phone">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <footer className="contacts__footer">
                <div className="contacts__footer-content">
                    <div className="contacts__footer-left">
                        <div className="contacts__footer-route">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                            </svg>
                            <span className="contacts__footer-route-text">Как добраться</span>
                            <button className="contacts__footer-map-btn">Создать свою карту.</button>
                        </div>
                    </div>

                    <nav className="contacts__footer-nav">
                        <a className="contacts__footer-link" href="#about">О клубе</a>
                        <span className="contacts__footer-separator">|</span>
                        <a className="contacts__footer-link" href="#schedule">Расписание</a>
                        <span className="contacts__footer-separator">|</span>
                        <a className="contacts__footer-link" href="#contacts">Контакты</a>
                        <span className="contacts__footer-separator">|</span>
                        <a className="contacts__footer-link" href="#rules">Правила клуба</a>
                    </nav>

                    <div className="contacts__footer-cta">
                        <button className="contacts__footer-phone">+7 (000) 000-00</button>
                        <button className="contacts__footer-btn">Оставить заявку</button>
                    </div>
                </div>

                <div className="contacts__footer-bottom">
                    <div className="contacts__footer-copyright">
                        <span className="contacts__footer-copyright-item">©2021-2023, WorldClass</span>
                        <span className="contacts__footer-copyright-item">+7 701 048 20 20</span>
                        <span className="contacts__footer-copyright-item">sales_botanic@worldclass.kz</span>
                    </div>
                    <div className="contacts__footer-logo">
                        <span className="contacts__footer-logo-text">World Class</span>
                    </div>
                </div>
            </footer>
        </section>
    )
}

export default Contacts
