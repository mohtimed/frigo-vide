import { Routes, Route } from 'react-router-dom'
import IngredientsProvider from './contexts/IngredientsContext'
import FavorisProvider from './contexts/FavorisContext'
import Accueil from './components/Accueil'
import Ajouter from './components/Ajouter'
import Recettes from './components/Recettes'
import RecetteDetail from './components/RecetteDetail'
import Favoris from './components/Favoris'

function App() {
  return (
    <IngredientsProvider>
      <FavorisProvider>
        <Routes>
          <Route path="/" element={<Accueil/>} />
          <Route path="/ajouter" element={<Ajouter/>} />
          <Route path="/recettes" element={<Recettes/>} />
          <Route path="/recette/:id" element={<RecetteDetail/>} />
          <Route path="/favoris" element={<Favoris/>} />
        </Routes>
      </FavorisProvider>
    </IngredientsProvider>
  )
}

export default App