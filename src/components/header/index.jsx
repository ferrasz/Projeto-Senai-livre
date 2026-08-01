import LogoGitHub from '../../assets/github-white-icon.webp'
import './style.css'

export const Header = () => {
    return(
        <header>
            <nav>
                <a href="">
                    Ferraz 
                    <img src={LogoGitHub} alt="Logo Github" />
                </a>
            </nav>
        </header>
    )
}