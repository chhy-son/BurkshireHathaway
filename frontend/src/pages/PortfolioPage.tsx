import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { PortfolioResponse } from '../types'

const COLORS = ['#534AB7', '#1D9E75', '#D85A30', '#D4537E', '#378ADD', '#639922', '#BA7517', '#888780', '#E24B4A', '#5DCAA5']

interface Props {
  portfolio: PortfolioResponse
  onReset: () => void
}

export default function PortfolioPage({ portfolio, onReset }: Props) {
  const pieData = [
    ...portfolio.sectorAllocations.map(s => ({
      name: s.sector,
      value: Math.round(s.allocationPercent),
    })),
    { name: '현금 보유', value: Math.round(portfolio.cashReservePercent) },
  ]

  const fmt = (n: number) => n.toLocaleString('ko-KR')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 10 }}>
              포트폴리오 결과
            </div>
            <h1 style={{ fontSize: 32 }}>나의 버크셔 포트폴리오</h1>
          </div>
          <button onClick={onReset} style={{ padding: '8px 16px', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-surface)', fontSize: 13, color: 'var(--color-text-secondary)' }}>
            ← 다시 설정
          </button>
        </div>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 40 }}>
          {[
            { label: '총 예산', value: `₩${fmt(portfolio.totalBudgetKrw)}` },
            { label: '투자 금액', value: `₩${fmt(portfolio.investedAmountKrw)}` },
            { label: '현금 보유', value: `₩${fmt(portfolio.cashReserveKrw)} (${Math.round(portfolio.cashReservePercent)}%)` },
          ].map(c => (
            <div key={c.label} style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '16px 20px' }}>
              <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginBottom: 6 }}>{c.label}</div>
              <div style={{ fontSize: 20, fontWeight: 500 }}>{c.value}</div>
            </div>
          ))}
        </div>

        {/* Pie Chart + Sector list */}
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24, marginBottom: 40 }}>
          <div style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '20px' }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>자산 배분</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" paddingAngle={2}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {pieData.map((d, i) => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                  <span style={{ flex: 1, color: 'var(--color-text-secondary)' }}>{d.name}</span>
                  <span style={{ fontWeight: 500 }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sector breakdowns */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {portfolio.sectorAllocations.map((sector, si) => (
              <div key={sector.sector} style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '16px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS[si % COLORS.length] }} />
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{sector.sector}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 13 }}>
                    <span style={{ color: 'var(--color-text-tertiary)' }}>{Math.round(sector.allocationPercent)}%</span>
                    <span style={{ fontWeight: 500 }}>₩{fmt(sector.totalValueKrw)}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {sector.stocks.map(stock => (
                    <div key={stock.ticker} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 80px 90px 70px', gap: 8, fontSize: 12, padding: '8px 0', borderTop: '0.5px solid var(--color-border)' }}>
                      <span style={{ fontWeight: 500, color: 'var(--color-accent)', fontFamily: 'var(--font-mono, monospace)' }}>{stock.ticker}</span>
                      <span style={{ color: 'var(--color-text-primary)' }}>{stock.companyName}</span>
                      <span style={{ color: 'var(--color-text-tertiary)', textAlign: 'right' }}>{stock.shares}주</span>
                      <span style={{ color: 'var(--color-text-tertiary)', textAlign: 'right' }}>₩{fmt(Math.round(stock.pricePerShareKrw))}</span>
                      <span style={{ fontWeight: 500, textAlign: 'right' }}>₩{fmt(stock.totalValueKrw)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rebalancing Rules */}
        <div style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>리밸런싱 가이드</div>
          <p style={{ fontSize: 13, color: 'var(--color-text-tertiary)', marginBottom: 20 }}>버크셔 원칙: 주가가 아닌 사업의 내재 가치를 기준으로 판단하세요.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {portfolio.rebalancingGuidelines.map((rule, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '180px 1fr 160px', gap: 16, padding: '12px 16px', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)', alignItems: 'start' }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginBottom: 4 }}>트리거</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{rule.trigger}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginBottom: 4 }}>대응 방안</div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{rule.action}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginBottom: 4 }}>기준값</div>
                  <div style={{ fontSize: 12, padding: '2px 8px', background: 'var(--color-accent-light)', color: 'var(--color-accent)', borderRadius: 20, display: 'inline-block' }}>{rule.threshold}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Principles */}
        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginBottom: 10 }}>적용된 버핏 원칙</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {portfolio.principlesApplied.map(p => (
              <span key={p} style={{ fontSize: 12, padding: '4px 12px', background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 20, color: 'var(--color-text-secondary)' }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
