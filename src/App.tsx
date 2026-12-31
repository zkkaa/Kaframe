import { Stage } from './app/Stage'
import { Navigate, Route, Routes } from 'react-router-dom'
import { t, useLang } from './core/i18n'
import { SvgDefs } from './ui/SvgDefs'
import { Header } from './app/sections/Header'
import { Footer } from './app/sections/Footer'
import { Home } from './app/pages/Home'
import { GalleryPage } from './app/pages/Pages'
import { DuoPick } from './features/duo/DuoPick'
import { ResultPage } from './features/result/ResultPage'
import { PickCount } from './features/solo/PickCount'
import { CameraPage } from './features/solo/CameraPage'
import { ReviewPage } from './features/solo/ReviewPage'
import { CustomizePage } from './features/solo/CustomizePage'

export default function App() {
  useLang()
  return (
    <>
      <SvgDefs />
      <a className="skip" href="#content" onClick={(e) => { e.preventDefault(); document.getElementById('content')?.focus() }}>{t('Skip to content')}</a>
      <div className="wrap">
        <Header />
        <div id="content" tabIndex={-1}>
        <Stage>{(loc) => (
        <Routes location={loc}>
          <Route path="/" element={<Home />} />
          <Route path="/solo" element={<PickCount />} />
          <Route path="/solo/kamera" element={<CameraPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/customize" element={<CustomizePage />} />
          <Route path="/hasil" element={<ResultPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/berdua" element={<DuoPick />} />
          <Route path="/berdua/kamera" element={<CameraPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        )}</Stage>
        </div>
        <Footer />
      </div>
    </>
  )
}
