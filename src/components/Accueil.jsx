// components/Accueil.jsx
import { Link } from 'react-router-dom'
import frigoImage from '../images/frigo.png'

export default function Accueil() {
    // c'est la page d'accueil, elle n'affiche rien de dynamique
    // juste un texte de présentation et un lien vers la page "ajouter"
    return (
        <div className="accueil">
            <h1>Frigo Vide</h1>

            <img src={frigoImage} alt="Frigo vide" className="frigo-illustration" />

            <p>L'application qui t'aide à mieux manger en utilisant tes restes et en économisant un maximum !</p>

            {/* Link plutôt que <a> pour ne pas recharger toute la page en changeant de route */}
            <Link to="/ajouter" className="bouton-cta">Qu'y a-t-il dans ton frigo ?</Link>
        </div>
    )
}