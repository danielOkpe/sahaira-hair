import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './components/navbar/NavBar'
import { RootRedirect } from './components/RootRedirect'
import HomePage from './pages/HomePage/HomePage'
import CollectionPage from './pages/CollectionPage/CollectionPage'
import AboutPage from './pages/AboutPage/AboutPage'
import ContactPage from './pages/ContactPage/ContactPage'
import Footer from './components/footer/Footer'

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<RootRedirect />}/>
        <Route path="/home" element={<HomePage />}/>
        <Route path="/collection" element={<CollectionPage />}/>
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/contact" element={<ContactPage />}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App