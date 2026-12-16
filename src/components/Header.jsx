import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className={`header theme-${theme}`}>
            <div className="header-top">
                <div className="header-brand">
                    <h1>SOCIAL NETWORK</h1>
                    <p>for communicate</p>
                </div>
                <button className="toggle" onClick={toggleTheme}>
                    {theme === "light" ? "🌙" : "🌞"}
                </button>
            </div>

            <nav className="navigation">
                <Link className={`nav-link theme-${theme}`} to="/">Главная</Link>
                <Link className={`nav-link theme-${theme}`} to="/profile">Моя страница</Link>
                <Link className={`nav-link theme-${theme}`} to="/settings">Настройки</Link>
                <Link className={`nav-link theme-${theme}`} to="/about">О проекте</Link>
                <Link className={`nav-link theme-${theme}`} to="/weather">Погода</Link>
                <Link className={`nav-link theme-${theme}`} to="/currency">Курсы валют</Link>
            </nav>
        </header>
    )
}

export default Header;