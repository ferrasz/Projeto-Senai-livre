import logoSenaiLivre from '../../assets/LogoSenaiLivre.png'
import './style.css'

export const Main = () => {
    return(
        <main>
            <img src={logoSenaiLivre} alt="Logo Senai livre" />
            <div className='content-main'>
                <h1>Bem-vindos ao consumo da API do <span>Senai-livre</span></h1>
                <p>Aqui você encontra informações sobre os produtos.</p>
                <nav>
                    <a href="" className='btn-primary'>Veja agora</a>
                    <a href="" className='btn-secondary'>Saiba mais</a>
                </nav>
            </div>
        </main>
    )
}