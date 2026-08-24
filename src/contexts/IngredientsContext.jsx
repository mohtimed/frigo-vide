// contexts/IngredientsContext.jsx
import { createContext, useContext, useState } from "react";

export const IngredientsContext = createContext()

export default function IngredientsProvider({ children }) {
    // stocke la liste des ingredients tapes par l'utilisateur
    // mis dans un contexte plutot qu'un useState local a Ajouter.jsx
    // comme ça la page Recettes peut lire les memes ingredients pour filtrer
    const [ingredients, setIngredients] = useState([])

    function ajouterIngredient(nom){
        // on garde tous les ingredients deja presents et on rajoute le nouveau a la suite
        setIngredients([...ingredients, nom])
    }

    function retirerIngredient(nom){
        // on garde tous les ingredients sauf celui qui correspond au nom passe en parametre
        setIngredients(ingredients.filter(ing => ing !== nom))
    }

    return (
        <IngredientsContext.Provider value={{ ingredients, ajouterIngredient, retirerIngredient }}>
            {children}
        </IngredientsContext.Provider>
    )
}

// hook personnalise : evite d'ecrire useContext(IngredientsContext) partout ou on en a besoin
export function useIngredients(){
    return useContext(IngredientsContext)
}