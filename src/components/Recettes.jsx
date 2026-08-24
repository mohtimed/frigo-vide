// components/Recettes.jsx
import { Link } from 'react-router-dom'
import { useIngredients } from '../contexts/IngredientsContext'
import recettesData from '../data/recettes_cuisine.json'
import BoutonNav from './BoutonNav'

export default function Recettes() {
    // ingredients vient du contexte, rempli par l'utilisateur sur la page Ajouter
    const { ingredients } = useIngredients()

    // fonction qui dit si une recette contient au moins un des ingredients saisis
    function contientIngredient(recette){
        // recette.ingredients est un tableau d'objets ({nom, quantite, unite, illustration})
        // on ne garde que le nom de chaque ingredient pour comparer avec ce que l'utilisateur a tape
        // .some() renvoie true des qu'une seule correspondance est trouvee
        return recette.ingredients.some(ing => ingredients.includes(ing.nom))
    }

    // on filtre tout le tableau de recettes en appliquant la fonction du dessus a chacune
    let recettesFiltrees = recettesData.filter(contientIngredient)

    return (
        <div className="recettes">
            <h2>Recettes proposées</h2>

            {
                // si ingredients est vide, contientIngredient renvoie toujours false
                // donc recettesFiltrees sera vide et rien ne s'affichera ici, c'est normal
                recettesFiltrees.map(recette => {
                    return (
                        // toute la carte est cliquable, elle mene vers le detail de la recette
                        <Link to={"/recette/" + recette.id} key={recette.id}>
                            <div className="recette-card">
                                <img src={recette.image} alt={recette.nom} />
                                <p>{recette.nom}</p>
                            </div>
                        </Link>
                    )
                })
            }

            <BoutonNav/>
        </div>
    )
}