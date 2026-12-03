import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './ui/Layout'
import { useStore } from './store'
import Dashboard from './pages/Dashboard'

const Plan = lazy(() => import('./pages/Plan'))
const Profile = lazy(() => import('./pages/Profile'))
const Diagnostic = lazy(() => import('./pages/Diagnostic'))
const Path = lazy(() => import('./pages/Path'))
const Lesson = lazy(() => import('./pages/Lesson'))
const Grammar = lazy(() => import('./pages/Grammar'))
const Vocabulary = lazy(() => import('./pages/Vocabulary'))
const Listening = lazy(() => import('./pages/Listening'))
const Reading = lazy(() => import('./pages/Reading'))
const Writing = lazy(() => import('./pages/Writing'))
const Speaking = lazy(() => import('./pages/Speaking'))
const Exams = lazy(() => import('./pages/Exams'))
const ExamRunner = lazy(() => import('./pages/ExamRunner'))
const Official = lazy(() => import('./pages/Official'))
const Errors = lazy(() => import('./pages/Errors'))
const Technical = lazy(() => import('./pages/Technical'))
const Materials = lazy(() => import('./pages/Materials'))
const Settings = lazy(() => import('./pages/Settings'))

export default function App() {
  const hydrated = useStore((s) => s.hydrated)
  return (
    <Layout>
      {!hydrated ? (
        <div className="py-20 text-center muted">Caricamento dei progressi…</div>
      ) : (
        <Suspense fallback={<div className="py-20 text-center muted">Caricamento…</div>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/plan" element={<Plan />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/diagnostic" element={<Diagnostic />} />
            <Route path="/path" element={<Path />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/grammar" element={<Grammar />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/listening" element={<Listening />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/speaking" element={<Speaking />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/exams/:id" element={<ExamRunner />} />
            <Route path="/official" element={<Official />} />
            <Route path="/official/:id" element={<Official />} />
            <Route path="/errors" element={<Errors />} />
            <Route path="/technical" element={<Technical />} />
            <Route path="/technical/:id" element={<Technical />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<div className="py-20 text-center"><div className="text-4xl">🤷</div><p className="mt-2">Pagina non trovata.</p></div>} />
          </Routes>
        </Suspense>
      )}
    </Layout>
  )
}
