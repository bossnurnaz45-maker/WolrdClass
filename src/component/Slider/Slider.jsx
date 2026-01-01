import './Slider.css'
import { useState, useEffect, useRef } from 'react'

function Slider() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isHovered, setIsHovered] = useState(false)
    const intervalRef = useRef(null)

    const images = [
        { id: 1, src: '/zal.webp', alt: 'Зал' },
        { id: 2, src: '/zal2.webp', alt: 'Зал 2' },
        { id: 3, src: '/ring.webp', alt: 'Ринг' },
        { id: 4, src: '/cycle.webp', alt: 'Велотренажеры' },
        { id: 5, src: '/Receprion.webp', alt: 'Ресепшн' },
        { id: 6, src: '/tatami.webp', alt: 'Татами' },
        { id: 7, src: '/cafe.webp', alt: 'Кафе' },
        { id: 8, src: '/box.webp', alt: 'Бокс' }
    ]

    useEffect(() => {
        if (!isHovered) {
            intervalRef.current = setInterval(() => {
                setCurrentIndex((prevIndex) => 
                    prevIndex === images.length - 1 ? 0 : prevIndex + 1
                )
            }, 3000)
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [isHovered, images.length])

    const goToSlide = (index) => {
        setCurrentIndex(index)
    }

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        )
    }

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        )
    }

    return (
        <section 
            className="slider"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="slider__wrapper">
                <button 
                    className="slider__arrow slider__arrow--prev"
                    onClick={prevSlide}
                    aria-label="Предыдущий слайд"
                >
                    ‹
                </button>

                <div className="slider__images">
                    {images.map((image, index) => (
                        <div
                            key={image.id}
                            className={`slider__image-wrapper ${
                                index === currentIndex ? 'slider__image-wrapper--active' : ''
                            }`}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="slider__image"
                            />
                        </div>
                    ))}
                </div>

                <button 
                    className="slider__arrow slider__arrow--next"
                    onClick={nextSlide}
                    aria-label="Следующий слайд"
                >
                    ›
                </button>
            </div>

            <div className="slider__dots">
                {images.map((_, index) => (
                    <button
                        key={index}
                        className={`slider__dot ${
                            index === currentIndex ? 'slider__dot--active' : ''
                        }`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Перейти к слайду ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    )
}

export default Slider
