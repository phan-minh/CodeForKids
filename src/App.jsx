import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TopBanner from './components/TopBanner'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CoursesPage from './pages/CoursesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <BrowserRouter>
      <TopBanner />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cac-khoa-hoc" element={<CoursesPage />} />
          <Route path="/ve-codekids" element={<AboutPage />} />
          <Route path="/lien-he" element={<ContactPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
