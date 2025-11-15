import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Input from './Components/Inputs/Input'
import Result from './Components/Result/Result'

function App() {

  return (
    <div className='outer'>
      <Input />
      <Result />
    </div>
  )
}

export default App
