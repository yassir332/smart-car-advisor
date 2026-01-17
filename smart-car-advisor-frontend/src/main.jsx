import React from 'react'
import ReactDOM from 'react-dom/client'

// Import React Router
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Import des pages
import LandingPage from './LandingPage'
import SearchPage from './SearchPage'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  </BrowserRouter>
)

