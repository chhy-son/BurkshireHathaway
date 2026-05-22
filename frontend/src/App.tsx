import { useState } from 'react'
import InputPage from './pages/InputPage'
import PortfolioPage from './pages/PortfolioPage'
import { PortfolioRequest, PortfolioResponse } from './types'
import axios from 'axios'

type AppState = 'input' | 'loading' | 'portfolio'

export default function App() {
  const [appState, setAppState] = useState<AppState>('input')
  const [portfolio, setPortfolio] = useState<PortfolioResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleBuild = async (request: PortfolioRequest) => {
    setAppState('loading')
    setError(null)
    try {
      const res = await axios.post<PortfolioResponse>('/api/portfolio/build', request)
      setPortfolio(res.data)
      setAppState('portfolio')
    } catch (e) {
      setError('포트폴리오 생성에 실패했습니다. 백엔드 서버가 실행 중인지 확인해 주세요.')
      setAppState('input')
    }
  }

  const handleReset = () => {
    setPortfolio(null)
    setAppState('input')
  }

  if (appState === 'loading') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 16 }}>
        <div style={{ fontSize: 32 }}>⏳</div>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 15 }}>버크셔 원칙에 따라 포트폴리오를 구성하는 중...</p>
      </div>
    )
  }

  if (appState === 'portfolio' && portfolio) {
    return <PortfolioPage portfolio={portfolio} onReset={handleReset} />
  }

  return <InputPage onBuild={handleBuild} error={error} />
}
