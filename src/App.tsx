import { lazy } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import './tecanki.css'
import { Layout } from './components/Layout'

const WordsStudy = lazy(() => import('./pages/WordsStudy').then((module) => ({ default: module.WordsStudy })))
const GrammarStudy = lazy(() => import('./pages/GrammarStudy').then((module) => ({ default: module.GrammarStudy })))
const GrammarList = lazy(() => import('./pages/GrammarList').then((module) => ({ default: module.GrammarList })))
const GrammarProgress = lazy(() => import('./pages/GrammarProgress').then((module) => ({ default: module.GrammarProgress })))
const WordsProgress = lazy(() => import('./pages/WordsProgress').then((module) => ({ default: module.WordsProgress })))
const Words = lazy(() => import('./pages/Words').then((module) => ({ default: module.Words })))
const Stats = lazy(() => import('./pages/Stats').then((module) => ({ default: module.Stats })))
const Settings = lazy(() => import('./pages/Settings').then((module) => ({ default: module.Settings })))
const WorkloadForecast = lazy(() => import('./pages/WorkloadForecast').then((module) => ({ default: module.WorkloadForecast })))

function NotFound() {
  return (
    <div className="page empty-state">
      <p className="eyebrow">404</p>
      <h1>ページが見つかりません</h1>
      <p>URLを確認するか、Words Ankiに戻って学習を続けてください。</p>
      <Link className="btn-primary" to="/study">
        Words Ankiへ戻る
      </Link>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/study" replace />} />
          <Route path="study" element={<WordsStudy />} />
          <Route path="study/progress" element={<WordsProgress />} />
          <Route path="grammar" element={<GrammarStudy />} />
          <Route path="grammar/list" element={<GrammarList />} />
          <Route path="grammar/progress" element={<GrammarProgress />} />
          <Route path="words" element={<Words />} />
          <Route path="stats" element={<Stats />} />
          <Route path="settings" element={<Settings />} />
          <Route path="settings/workload" element={<WorkloadForecast />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
