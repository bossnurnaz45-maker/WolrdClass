import './Login.css'

function Login(){
    return(
       <div className="login-page">
        <div className="login-page__blob"></div>
           <div className="login-page__wrapper">
            <form className="login-page__form" action="">
                <h2 className="login-page__title">Login</h2>
                <div className="login-page__input-box">
                    <span className="login-page__icon"><ion-icon name="mail"></ion-icon></span>
                    <input className="login-page__input" type="email" required />
                    <label className="login-page__label">Email</label>
                </div>

                <div className="login-page__input-box">
                    <span className="login-page__icon"><ion-icon name="lock-closed"></ion-icon></span>
                    <input className="login-page__input" type="password" required />
                    <label className="login-page__label">Password</label>
                </div>

                <div className="login-page__remember-forgot">
                    <label className="login-page__remember-label">
                        <input className="login-page__checkbox" type="checkbox" />Remember me
                    </label>
                    <a className="login-page__forgot-link" href="#">Forgot Password?</a>
                </div>

                <button className="login-page__button" type='submit'>Login</button>
                <div className="login-page__register-link">
                    <p className="login-page__register-text">Don't have an account? <a className="login-page__register-link-item" href="#">Register</a></p>
                </div>
            </form>
           </div>
       </div>
    )
}

export default Login
