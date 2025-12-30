import './App.css'
import {BrowserRouter} from 'react-router-dom'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Section from './Components/Section'
import Nav from './Components/Nav'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header/>
        <Nav/>
        <Section/>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
