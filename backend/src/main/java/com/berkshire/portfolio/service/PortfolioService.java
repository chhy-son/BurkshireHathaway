package com.berkshire.portfolio.service;

import com.berkshire.portfolio.dto.PortfolioDtos.*;
import com.berkshire.portfolio.model.StockInfo;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class PortfolioService {

    // Berkshire principle: always hold cash reserve (安全마진)
    private static final Map<RiskProfile, Double> CASH_RESERVE_RATIO = Map.of(
        RiskProfile.CONSERVATIVE, 0.30,
        RiskProfile.BALANCED,     0.20,
        RiskProfile.GROWTH,       0.10
    );

    // Max stocks per sector — concentration over diversification (Buffett principle)
    private static final int MAX_STOCKS_PER_SECTOR = 2;

    public PortfolioResponse buildPortfolio(PortfolioRequest request) {
        long budget = request.getBudgetKrw();
        List<String> sectors = request.getSelectedSectors();
        RiskProfile risk = request.getRiskProfile();

        // 1. Calculate cash reserve
        double cashRatio = CASH_RESERVE_RATIO.get(risk);
        long cashReserve = Math.round(budget * cashRatio);
        long investBudget = budget - cashReserve;

        // 2. Calculate sector allocations (equal weight as default Berkshire simplicity)
        int sectorCount = sectors.size();
        long budgetPerSector = investBudget / sectorCount;

        List<SectorAllocation> allocations = new ArrayList<>();

        for (String sectorId : sectors) {
            List<StockInfo> universe = StockInfo.UNIVERSE.getOrDefault(sectorId, List.of());
            if (universe.isEmpty()) continue;

            // Sort by buffett score descending, take top N
            List<StockInfo> picked = universe.stream()
                .sorted(Comparator.comparingInt(StockInfo::getBuffettScore).reversed())
                .limit(MAX_STOCKS_PER_SECTOR)
                .toList();

            long budgetPerStock = budgetPerSector / picked.size();
            List<StockHolding> holdings = new ArrayList<>();
            long sectorActualTotal = 0;

            for (StockInfo stock : picked) {
                int shares = (int) (budgetPerStock / stock.getPriceKrw());
                if (shares == 0) shares = 1; // always buy at least 1 share
                long totalValue = (long) shares * stock.getPriceKrw();
                sectorActualTotal += totalValue;

                StockHolding holding = new StockHolding();
                holding.setTicker(stock.getTicker());
                holding.setCompanyName(stock.getCompanyName());
                holding.setSector(stock.getSector());
                holding.setShares(shares);
                holding.setPricePerShareKrw(stock.getPriceKrw());
                holding.setTotalValueKrw(totalValue);
                holding.setAllocationPercent(Math.round(totalValue * 1000.0 / budget) / 10.0);
                holding.setBuffettReason(stock.getBuffettReason());
                holding.setMoatType(translateMoat(stock.getMoatType()));
                holdings.add(holding);
            }

            SectorAllocation allocation = new SectorAllocation();
            allocation.setSector(picked.get(0).getSector());
            allocation.setAllocationPercent(Math.round(sectorActualTotal * 1000.0 / budget) / 10.0);
            allocation.setTotalValueKrw(sectorActualTotal);
            allocation.setStocks(holdings);
            allocations.add(allocation);
        }

        long actualInvested = allocations.stream()
            .mapToLong(SectorAllocation::getTotalValueKrw).sum();
        long actualCash = budget - actualInvested;

        // 3. Build response
        PortfolioResponse response = new PortfolioResponse();
        response.setTotalBudgetKrw(budget);
        response.setInvestedAmountKrw(actualInvested);
        response.setCashReserveKrw(actualCash);
        response.setCashReservePercent(Math.round(actualCash * 1000.0 / budget) / 10.0);
        response.setSectorAllocations(allocations);
        response.setRebalancingGuidelines(buildRebalancingRules(risk, sectors.size()));
        response.setPrinciplesApplied(buildPrinciples(risk));

        return response;
    }

    private List<RebalancingRule> buildRebalancingRules(RiskProfile risk, int sectorCount) {
        List<RebalancingRule> rules = new ArrayList<>();

        // Rule 1: sector drift
        RebalancingRule driftRule = new RebalancingRule();
        driftRule.setTrigger("특정 섹터 비중 급등");
        driftRule.setAction("비중이 목표치를 초과한 섹터를 일부 매도하고, 현금 비율을 유지하거나 타 섹터를 매수");
        driftRule.setThreshold("목표 비중 ±" + (sectorCount <= 3 ? "10" : "7") + "%");
        rules.add(driftRule);

        // Rule 2: cash deployment on market drop
        RebalancingRule dropRule = new RebalancingRule();
        dropRule.setTrigger("시장 전반 급락");
        dropRule.setAction("보유 현금의 50%를 가장 버핏 점수가 높은 종목 추가 매수. 나머지 현금은 유지");
        dropRule.setThreshold("포트폴리오 -15% 이하");
        rules.add(dropRule);

        // Rule 3: individual stock surge — partial trim
        RebalancingRule surgeRule = new RebalancingRule();
        surgeRule.setTrigger("개별 종목 과도한 상승");
        surgeRule.setAction("해당 종목 10~20% 트리밍 후 현금 편입. 내재가치 대비 고평가 여부 재검토");
        surgeRule.setThreshold("개별 종목 +40% 이상 (6개월 내)");
        rules.add(surgeRule);

        // Rule 4: rebalancing frequency
        RebalancingRule freqRule = new RebalancingRule();
        freqRule.setTrigger("정기 점검");
        freqRule.setAction("분기 1회 포트폴리오 검토. 각 기업의 경쟁 우위(해자)가 유지되는지 사업 보고서 확인");
        freqRule.setThreshold("분기 1회");
        rules.add(freqRule);

        // Conditional: cash increase for conservative
        if (risk == RiskProfile.CONSERVATIVE) {
            RebalancingRule conservRule = new RebalancingRule();
            conservRule.setTrigger("금리 급등 / 경기 침체 신호");
            conservRule.setAction("주식 비중을 5~10% 추가 축소하여 현금을 최대 40%까지 확보. 버핏: '현금은 기회비용이 아니라 탄약이다'");
            conservRule.setThreshold("현금 비중 40% 상한");
            rules.add(conservRule);
        }

        return rules;
    }

    private List<String> buildPrinciples(RiskProfile risk) {
        List<String> principles = new ArrayList<>(List.of(
            "경제적 해자(Moat) 우선 선정",
            "이해할 수 있는 사업만 투자",
            "장기 보유 — 최소 5년 관점",
            "내재가치 대비 안전마진 확보",
            "현금 보유로 기회 대응 준비"
        ));
        if (risk == RiskProfile.CONSERVATIVE) principles.add("방어주 및 배당주 중심 구성");
        if (risk == RiskProfile.GROWTH) principles.add("성장 해자 기업 비중 확대");
        return principles;
    }

    private String translateMoat(String moatType) {
        return switch (moatType) {
            case "brand"      -> "브랜드 해자";
            case "network"    -> "네트워크 효과";
            case "cost"       -> "비용 우위";
            case "switching"  -> "전환 비용";
            case "regulatory" -> "규제·인허가";
            default           -> moatType;
        };
    }
}
