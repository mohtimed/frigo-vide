// components/Ajouter.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useIngredients } from '../contexts/IngredientsContext'
import BoutonNav from './BoutonNav'

export default function Ajouter() {
    // ingredients vient du contexte : comme ça la liste reste accessible
    // même quand on change de page (contrairement a un useState local qui serait perdu)
    const { ingredients, ajouterIngredient, retirerIngredient } = useIngredients()

    // saisie lui reste local a ce composant, il n'a d'utilité que pendant la frappe
    const [saisie, setSaisie] = useState("")

    function ajouter(){
        // on ajoute l'ingredient dans le contexte
        ajouterIngredient(saisie)
        // puis on vide le champ pour permettre une nouvelle saisie
        setSaisie("")
    }

    return (
        <div className="ajouter">
            <h2>Ajouter des ingrédients</h2>

            {/* value={saisie} rend l'input "contrôlé" : sa valeur affichée dépend toujours de l'état */}
            <input type="text" value={saisie} onChange={(e)=>{setSaisie(e.target.value)}} />
            <button onClick={ajouter}>Ajouter</button>

            <p>Dans mon frigo il y a :</p>
            {
                // on boucle sur les ingredients pour les afficher un par un
                // key={index} car un ingredient est juste une chaine de texte, pas un objet avec un id
                ingredients.map((ing, index) => {
                    return (
                        <div key={index}>
                            <span>{ing}</span>
                            {/* au clic sur "x" on retire cet ingredient précis du contexte */}
                            <button onClick={()=>{retirerIngredient(ing)}}>x</button>
                        </div>
                    )
                })
            }

            {/* Link envoie vers la page recettes, qui va lire les mêmes ingredients depuis le contexte */}
            <Link to="/recettes">GO</Link>

            <BoutonNav/>
        </div>
    )
}