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
        <section className="contacts" id='contacts'>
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
                </div>
            </div>

            <footer className="contacts__footer">
                <div className="contacts__footer-bottom">
                    <div className="contacts__footer-copyright">
                        <span className="contacts__footer-copyright-item">©2021-2023, WorldClass</span>
                        <span className="contacts__footer-copyright-item">+7 701 048 20 20</span>
                        <span className="contacts__footer-copyright-item">sales_botanic@worldclass.kz</span>
                    </div>

                </div>
            </footer>
        </section>
    )
}

export default Contacts
