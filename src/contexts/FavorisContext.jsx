// contexts/FavorisContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

export const FavorisContext = createContext()

export default function FavorisProvider({ children }) {
    // useState(() => {...}) : on passe une fonction plutot qu'une valeur directe
    // comme ça le localStorage n'est lu qu'une seule fois au montage, pas a chaque render
    const [favoris, setFavoris] = useState(() => {
        const stockage = localStorage.getItem("favoris")
        // le localStorage ne stocke que du texte, donc si y'a quelque chose
        // on le reconvertit en tableau avec JSON.parse, sinon on part sur un tableau vide
        return stockage ? JSON.parse(stockage) : []
    })

    // a chaque fois que favoris change (ajout ou suppression), on resauvegarde tout dans le localStorage
    // JSON.stringify pour reconvertir le tableau en texte, l'inverse de JSON.parse au dessus
    useEffect(() => {
        localStorage.setItem("favoris", JSON.stringify(favoris))
    }, [favoris])

    function toggleFavori(recette){
        // on verifie d'abord si la recette est deja dans les favoris
        const dejaFavori = favoris.some(f => f.id === recette.id)
        if(dejaFavori){
            // si elle y est deja, on la retire en gardant tout sauf celle-ci
            setFavoris(favoris.filter(f => f.id !== recette.id))
        } else {
            // sinon on l'ajoute a la suite des favoris existants
            setFavoris([...favoris, recette])
        }
    }

    // sert juste a savoir si une recette precise est deja en favoris
    // utilise dans RecetteDetail pour changer le texte du bouton
    function estFavori(id){
        return favoris.some(f => f.id === id)
    }

    return (
        <FavorisContext.Provider value={{ favoris, toggleFavori, estFavori }}>
            {children}
        </FavorisContext.Provider>
    )
}

// hook personnalise : evite d'ecrire useContext(FavorisContext) partout
export function useFavoris(){
    return useContext(FavorisContext)
}