import React from 'react'
import Header from './components/Header'

import './App.css'
import ThemeSwitcher from './components/ThemeSwitcher'
import AppearanceInfo from './components/AppearanceInfo'
import Cards from './components/Cards'

function App() {
  return (
    <div class="container">
    <Header/>
    <ThemeSwitcher/>
    <AppearanceInfo/>
    <Cards/>
    </div>
  )
}
export default App
