// components/BoutonNav.jsx
import { Link } from 'react-router-dom'
import { HouseIcon, ListBulletsIcon, BookmarkSimpleIcon } from '@phosphor-icons/react'

// ce composant est réutilisé sur toutes les pages sauf l'accueil
// il permet de naviguer entre les 3 écrans principaux sans jamais recharger la page
export default function BoutonNav() {
    return (
        <nav className="bottom-nav">
            {/* chaque Link change juste la route, le composant BoutonNav lui reste affiché tout le temps */}
            <Link to="/"><HouseIcon size={24} /></Link>
            <Link to="/recettes"><ListBulletsIcon size={24} /></Link>
            <Link to="/favoris"><BookmarkSimpleIcon size={24} /></Link>
        </nav>
    )
}