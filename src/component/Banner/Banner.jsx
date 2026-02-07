import './banner.css'

function Banner() {
    const handleScrolltoPrice=(e)=>{
        e.preventDefault()
        const element = document.getElementById('price')
        if(element){
            element.scrollIntoView({behavior:'smooth',block:'start'})
        }
    }
    return (
        <section className="banner">
            <video
                className="banner__video"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
            >
                <source src="/video.mp4" type="video/mp4" />
            </video>
            <div className="banner__wrapper">
                <div className="banner__content">
                    <h1 className="banner__title">
                        <span className="banner__title-text">КЛУБНАЯ КАРТА ПО</span>
                        <span className="banner__title-text banner__title-text--large">СПЕЦИАЛЬНОЙ ЦЕНЕ</span>
                    </h1>
                    <button
                     className="banner__button"
                     onClick={handleScrolltoPrice}>УЗНАТЬ О КЛУБНОЙ КАРТЕ!</button>
                </div>
            </div>
        </section>
    )
}
  
export default Banner
