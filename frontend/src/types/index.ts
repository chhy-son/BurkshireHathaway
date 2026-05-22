export interface Sector {
  id: string
  name: string
  description: string
  icon: string
  buffettNote: string
}

export interface PortfolioRequest {
  budgetKrw: number
  selectedSectors: string[]
  riskProfile: 'conservative' | 'balanced' | 'growth'
}

export interface StockHolding {
  ticker: string
  companyName: string
  sector: string
  shares: number
  pricePerShareKrw: number
  totalValueKrw: number
  allocationPercent: number
  buffettReason: string
  moatType: string
}

export interface SectorAllocation {
  sector: string
  allocationPercent: number
  totalValueKrw: number
  stocks: StockHolding[]
}

export interface PortfolioResponse {
  totalBudgetKrw: number
  investedAmountKrw: number
  cashReserveKrw: number
  cashReservePercent: number
  sectorAllocations: SectorAllocation[]
  rebalancingGuidelines: RebalancingRule[]
  principlesApplied: string[]
}

export interface RebalancingRule {
  trigger: string
  action: string
  threshold: string
}
