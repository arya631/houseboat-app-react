import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddHouseboat from './AddHouseboat'
import SearchHouseboat from './SearchHouseboat'
import DeleteHouseboat from './DeleteHouseboat'
import ViewHouseboat from './ViewHouseboat'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddHouseboat />} />
  <Route path="/add" element={<AddHouseboat />} />
  <Route path="/view" element={<ViewHouseboat />} />
  
  <Route path="/search" element={<SearchHouseboat />} />
  <Route path="/delete" element={<DeleteHouseboat />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
