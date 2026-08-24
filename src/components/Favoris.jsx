// components/Favoris.jsx
import { Link } from 'react-router-dom'
import { useFavoris } from '../contexts/FavorisContext'
import BoutonNav from './BoutonNav'

export default function Favoris() {
    // favoris vient directement du contexte, déjà rempli (et sauvegardé dans le localStorage)
    // pas besoin de useState ni de logique de filtrage ici, ce composant ne fait qu'afficher
    // c'est FavorisContext qui gère tout le travail (ajout, suppression, sauvegarde)
    const { favoris } = useFavoris()

    return (
        <div className="favoris">
            <h2>Mes favoris</h2>

            {
                // si favoris est vide (aucune recette ajoutée), .map() ne fait rien tourner
                // et rien ne s'affiche, pas besoin de condition particulière pour ça
                favoris.map(recette => {
                    return (
                        // key={recette.id} car ici chaque recette a un vrai id unique venant du json
                        // contrairement aux ingredients qui eux n'avaient qu'une chaine de texte

                        // toute la carte est cliquable car le Link englobe le contenu
                        // et mène vers le détail de la recette, comme dans Recettes.jsx
                        <Link to={"/recette/" + recette.id} key={recette.id}>
                            <div className="recette-card">
                                <img src={recette.image} alt={recette.nom} />
                                <p>{recette.nom}</p>
                            </div>
                        </Link>
                    )
                })
            }

            {/* barre de nav fixe, présente sur toutes les pages sauf l'accueil */}
            <BoutonNav/>
        </div>
    )
}