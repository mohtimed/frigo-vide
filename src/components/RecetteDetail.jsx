// components/RecetteDetail.jsx
import { useParams } from 'react-router-dom'
import { useFavoris } from '../contexts/FavorisContext'
import recettesData from '../data/recettes_cuisine.json'
import BoutonNav from './BoutonNav'

export default function RecetteDetail() {
    // useParams récupère les paramètres dynamiques de l'url
    // ici :id vient de la route définie dans App.jsx ("/recette/:id")
    const { id } = useParams()

    const { toggleFavori, estFavori } = useFavoris()

    // id vient de l'url donc c'est une chaine de texte ("3")
    // alors que recette.id dans le json est un nombre (3)
    // on utilise == plutot que === pour que la comparaison fonctionne quand meme
    let recette = recettesData.find(r => r.id == id)

    return (
        <div className="recette-detail">
            <img src={recette.image} alt={recette.nom} />
            <h2>{recette.nom}</h2>

            <p>Préparation : {recette.temps_preparation}</p>
            <p>Cuisson : {recette.temps_cuisson}</p>
            <p>Personnes : {recette.nombre_personnes}</p>

            {/* toggleFavori ajoute ou retire la recette selon si elle y est deja
                estFavori sert juste a adapter le texte du bouton en fonction de l'etat actuel */}
            <button onClick={()=>{toggleFavori(recette)}}>
                {estFavori(recette.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
            </button>

            <h3>Ingrédients</h3>
            {
                // chaque ingredient est un objet avec plusieurs infos (nom, quantite, unite, illustration)
                // on les affiche toutes cote a cote sur la meme ligne
                recette.ingredients.map((ing, index) => {
                    return (
                        <p key={index}>{ing.illustration} {ing.quantite} {ing.unite} {ing.nom}</p>
                    )
                })
            }

            <h3>Étapes</h3>
            {
                // index + 1 pour numeroter les etapes a partir de 1 et pas 0
                recette.etapes.map((etape, index) => {
                    return <p key={index}>{index + 1}. {etape}</p>
                })
            }

            <BoutonNav/>
        </div>
    )
}