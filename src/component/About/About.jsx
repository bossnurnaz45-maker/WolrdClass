import './About.css'

function About() {
    return (
        <section className="about">
            <div className="about__content">
                <h2 className="about__title">World Class Ботанический</h2>
                <p className="about__description">Фитнес-клуб World Class Ботанический
                    - ваш оазис фитнеса и релаксации в сердце природы. Общая площадь клуба составляет 2000 м2.</p>

                <p className="about__description">В нашем фитнес-клубе вас ждет просторный тренажерный зал с панорамными окнами,
                    где тренировки станут настоящим удовольствием. У нас вы найдете широкий выбор групповых занятий (более 50 в неделю!),
                    откроете для себя программы Les Mills, или же воспользуетесь услугами персонального тренера, который разработает
                    индивидуальную программу для достижения ваших целей.</p>

                <button className="about__button">Присоединяйтесь к нам</button>

                <img className="about__image about__image--girls" src="/worldClassGirls.webp" alt="World Class фитнес-клуб" />
            </div>

            <div className="about__picture">
                <img className="about__image about__image--girl" src="/worldClassGirl.webp" alt="World Class фитнес-клуб" />
            </div>
        </section>
    )
}

export default About
