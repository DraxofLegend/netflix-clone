import './css/App.css'
import NavBar from './components/NavBar'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import { MovieProvider } from './context/MovieContext'

function App() {

  const movieNumber = 2

  return (
    <MovieProvider>
    <NavBar></NavBar>  
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/favorites" element={<Favorites></Favorites>}></Route>
      </Routes>
    </main>
    </MovieProvider>
  )
}  
  
export default App
