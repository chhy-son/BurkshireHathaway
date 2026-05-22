import { useState } from 'react'
import { PortfolioRequest, Sector } from '../types'

const SECTORS: Sector[] = [
  { id: 'finance', name: '금융·보험', description: '버크셔의 핵심 역량 분야', icon: '🏦', buffettNote: '"보험업은 현금을 무료로 쓸 수 있게 해준다"' },
  { id: 'consumer', name: '소비재', description: '강력한 브랜드 해자', icon: '🛒', buffettNote: '"사람들이 반복 구매하는 것에 투자하라"' },
  { id: 'energy', name: '에너지', description: '장기 인프라 자산', icon: '⚡', buffettNote: '"에너지는 문명의 기반이다"' },
  { id: 'tech', name: '기술', description: '검증된 기술 기업', icon: '💻', buffettNote: '"이해할 수 있는 기술만 산다"' },
  { id: 'health', name: '헬스케어', description: '방어적 성장주', icon: '🏥', buffettNote: '"헬스케어 수요는 경기와 무관하다"' },
  { id: 'industrial', name: '산업재', description: '실물 경제 기반', icon: '🔧', buffettNote: '"미국 경제와 함께 성장하는 기업"' },
  { id: 'transport', name: '운송·물류', description: 'BNSF 철도 철학', icon: '🚂', buffettNote: '"인프라는 대체 불가능한 해자다"' },
  { id: 'realestate', name: '부동산', description: '유형 자산 가치', icon: '🏠', buffettNote: '"토지는 더 만들 수 없다"' },
  { id: 'utility', name: '유틸리티', description: '안정적 현금흐름', icon: '💧', buffettNote: '"규제된 독점은 훌륭한 사업이다"' },
  { id: 'materials', name: '소재·화학', description: '원자재 기반 기업', icon: '⚗️', buffettNote: '"산업의 원료가 되는 사업"' },
]

const RISK_OPTIONS = [
  { value: 'conservative', label: '안정형', desc: '현금 30% 보유, 방어주 위주' },
  { value: 'balanced', label: '균형형', desc: '현금 20%, 성장+가치 균형' },
  { value: 'growth', label: '성장형', desc: '현금 10%, 성장주 비중 확대' },
]

interface Props {
  onBuild: (req: PortfolioRequest) => void
  error: string | null
}

export default function InputPage({ onBuild, error }: Props) {
  const [budget, setBudget] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [risk, setRisk] = useState<'conservative' | 'balanced' | 'growth'>('balanced')
  const [hoveredSector, setHoveredSector] = useState<Sector | null>(null)

  const toggleSector = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else if (next.size < 5) next.add(id)
      return next
    })
  }

  const canBuild = selected.size >= 1 && parseFloat(budget) > 0

  const handleSubmit = () => {
    if (!canBuild) return
    onBuild({
      budgetKrw: parseFloat(budget),
      selectedSectors: Array.from(selected),
      riskProfile: risk,
    })
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px 80px' }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.1em', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 12 }}>
            Berkshire Hathaway Principles
          </div>
          <h1 style={{ fontSize: 38, lineHeight: 1.2, marginBottom: 16 }}>
            나만의 가치투자<br />포트폴리오
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, maxWidth: 480 }}>
            워런 버핏의 투자 철학 — 경제적 해자, 안전마진, 장기보유 — 을 바탕으로 예산과 관심 섹터를 입력하면 맞춤 포트폴리오를 제안합니다.
          </p>
        </div>

        {/* Step 1: Budget */}
        <section style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 12 }}>
            Step 1 — 투자 예산
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20, fontWeight: 500, color: 'var(--color-text-secondary)', background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '10px 16px' }}>₩</span>
            <input
              type="number"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              placeholder="10000000"
              min={0}
              step={100000}
              style={{
                flex: 1,
                fontSize: 24,
                fontWeight: 500,
                padding: '10px 16px',
                border: '0.5px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
            />
          </div>
          {budget && (
            <p style={{ marginTop: 8, fontSize: 13, color: 'var(--color-text-tertiary)' }}>
              {parseFloat(budget).toLocaleString('ko-KR')}원
            </p>
          )}
          <p style={{ marginTop: 8, fontSize: 13, color: 'var(--color-text-tertiary)' }}>
            💡 버핏 원칙: 생활비와 비상자금을 제외한 여유 자금만 투자하세요.
          </p>
        </section>

        {/* Step 2: Risk Profile */}
        <section style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 12 }}>
            Step 2 — 투자 성향
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {RISK_OPTIONS.map(r => (
              <button
                key={r.value}
                onClick={() => setRisk(r.value as typeof risk)}
                style={{
                  padding: '14px 12px',
                  border: risk === r.value ? '1.5px solid var(--color-accent)' : '0.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  background: risk === r.value ? 'var(--color-accent-light)' : 'var(--color-surface)',
                  textAlign: 'left',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ fontWeight: 500, fontSize: 14, color: risk === r.value ? 'var(--color-accent)' : 'var(--color-text-primary)', marginBottom: 4 }}>{r.label}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', lineHeight: 1.4 }}>{r.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 3: Sectors */}
        <section style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>
              Step 3 — 투자 섹터 선택
            </div>
            <span style={{ fontSize: 13, color: selected.size >= 5 ? 'var(--color-warning)' : 'var(--color-text-tertiary)' }}>
              {selected.size}/5 선택됨
            </span>
          </div>

          {hoveredSector && (
            <div style={{ marginBottom: 12, padding: '10px 14px', background: 'var(--color-accent-light)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-accent)', fontSize: 13, color: 'var(--color-accent-hover)', fontStyle: 'italic' }}>
              {hoveredSector.buffettNote}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 10 }}>
            {SECTORS.map(s => {
              const isSelected = selected.has(s.id)
              const isDisabled = !isSelected && selected.size >= 5
              return (
                <button
                  key={s.id}
                  onClick={() => toggleSector(s.id)}
                  onMouseEnter={() => setHoveredSector(s)}
                  onMouseLeave={() => setHoveredSector(null)}
                  disabled={isDisabled}
                  style={{
                    padding: '14px 12px',
                    border: isSelected ? '1.5px solid var(--color-accent)' : '0.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? 'var(--color-accent-light)' : isDisabled ? '#F5F5F3' : 'var(--color-surface)',
                    textAlign: 'left',
                    opacity: isDisabled ? 0.5 : 1,
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: isSelected ? 'var(--color-accent-hover)' : 'var(--color-text-primary)', marginBottom: 3 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', lineHeight: 1.4 }}>{s.description}</div>
                </button>
              )
            })}
          </div>
        </section>

        {/* Error */}
        {error && (
          <div style={{ marginBottom: 16, padding: '12px 16px', background: 'var(--color-danger-bg)', border: '0.5px solid #F09595', borderRadius: 'var(--radius-md)', fontSize: 13, color: 'var(--color-danger)' }}>
            {error}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={handleSubmit}
          disabled={!canBuild}
          style={{
            width: '100%',
            padding: '16px',
            fontSize: 16,
            fontWeight: 500,
            background: canBuild ? 'var(--color-accent)' : 'var(--color-border)',
            color: canBuild ? '#fff' : 'var(--color-text-tertiary)',
            borderRadius: 'var(--radius-md)',
            transition: 'background 0.15s, transform 0.1s',
          }}
          onMouseEnter={e => { if (canBuild) (e.target as HTMLButtonElement).style.background = 'var(--color-accent-hover)' }}
          onMouseLeave={e => { if (canBuild) (e.target as HTMLButtonElement).style.background = 'var(--color-accent)' }}
        >
          포트폴리오 생성하기 →
        </button>

        <p style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--color-text-tertiary)' }}>
          {!canBuild ? (selected.size === 0 ? '섹터를 1개 이상 선택하고 예산을 입력하세요' : '예산을 입력하세요') : `${selected.size}개 섹터 · ${parseFloat(budget || '0').toLocaleString('ko-KR')}원으로 포트폴리오 구성`}
        </p>
      </div>
    </div>
  )
}
