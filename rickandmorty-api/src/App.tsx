import './App.css'
import './components/CardComponent.scss'
import './components/Navbar.css'
import CardComponent from './components/CardComponent'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import CharacterDetailCard from './components/CharacterDetailCard'
import Layout from './components/Layout'


function App() {

  return (
    <Routes>
      <Route>
        <Route path='/' element={<Layout/>}/>
        <Route index element={<Home/>}/>
        <Route path='/personaggi' element={<CardComponent/>}/>
        <Route path='personaggi/:id' element={<CharacterDetailCard/>}/>
      </Route>
    </Routes>
  )
}

export default App
