package com.berkshire.portfolio.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

public class PortfolioDtos {

    @Data
    public static class PortfolioRequest {
        @NotNull
        @Min(value = 100000, message = "최소 10만원 이상 입력해주세요")
        private Long budgetKrw;

        @NotEmpty(message = "섹터를 1개 이상 선택해주세요")
        private List<String> selectedSectors;

        private RiskProfile riskProfile = RiskProfile.BALANCED;
    }

    public enum RiskProfile {
        CONSERVATIVE, BALANCED, GROWTH
    }

    @Data
    public static class PortfolioResponse {
        private long totalBudgetKrw;
        private long investedAmountKrw;
        private long cashReserveKrw;
        private double cashReservePercent;
        private List<SectorAllocation> sectorAllocations;
        private List<RebalancingRule> rebalancingGuidelines;
        private List<String> principlesApplied;
    }

    @Data
    public static class SectorAllocation {
        private String sector;
        private double allocationPercent;
        private long totalValueKrw;
        private List<StockHolding> stocks;
    }

    @Data
    public static class StockHolding {
        private String ticker;
        private String companyName;
        private String sector;
        private int shares;
        private long pricePerShareKrw;
        private long totalValueKrw;
        private double allocationPercent;
        private String buffettReason;
        private String moatType;
    }

    @Data
    public static class RebalancingRule {
        private String trigger;
        private String action;
        private String threshold;
    }
}
