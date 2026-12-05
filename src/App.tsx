import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Labs } from './pages/Labs'
import { NotFound } from './pages/NotFound'
import { Projects } from './pages/Projects'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="labs" element={<Labs />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
