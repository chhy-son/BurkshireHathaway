package com.berkshire.portfolio.model;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
public class StockInfo {
    private String ticker;
    private String companyName;
    private String sector;
    private long priceKrw;         // approximate KRW price (1 USD ~ 1350 KRW)
    private String buffettReason;
    private String moatType;       // brand / network / cost / switching / regulatory
    private int buffettScore;      // 1-10: how aligned with BH principles

    /**
     * Berkshire-aligned stock universe, mapped by sector ID.
     * Prices are approximate KRW equivalents as of mid-2025.
     */
    public static final Map<String, List<StockInfo>> UNIVERSE = Map.of(

        "finance", List.of(
            new StockInfo("BAC", "Bank of America", "금융·보험", 590_000L,
                "버크셔가 대량 보유 중인 대형 은행. 안정적 이자마진과 규모의 경제.", "cost", 9),
            new StockInfo("AXP", "American Express", "금융·보험", 3_420_000L,
                "프리미엄 카드 네트워크. 브랜드 충성도와 높은 전환 비용이 강력한 해자.", "brand", 10),
            new StockInfo("MCO", "Moody's Corporation", "금융·보험", 5_800_000L,
                "신용평가 과점. 규제된 독점에 가까운 시장 지위.", "regulatory", 8)
        ),

        "consumer", List.of(
            new StockInfo("KO", "Coca-Cola", "소비재", 890_000L,
                "버핏 최장기 보유 종목. 전 세계 150년 브랜드 파워와 반복 구매.", "brand", 10),
            new StockInfo("KHC", "Kraft Heinz", "소비재", 490_000L,
                "필수 식품 브랜드 포트폴리오. 방어적 소비재의 전형.", "brand", 7),
            new StockInfo("PG", "Procter & Gamble", "소비재", 2_270_000L,
                "생활 필수품 글로벌 1위. 가격 결정력과 유통망이 탁월한 해자.", "brand", 9)
        ),

        "energy", List.of(
            new StockInfo("OXY", "Occidental Petroleum", "에너지", 840_000L,
                "버크셔 최근 적극 매수. 낮은 생산단가와 탄소 포집 기술.", "cost", 9),
            new StockInfo("CVX", "Chevron", "에너지", 2_160_000L,
                "세계 최대 통합 에너지 기업. 강력한 배당과 자사주 매입.", "cost", 8),
            new StockInfo("PSX", "Phillips 66", "에너지", 1_720_000L,
                "정제·화학·미드스트림 통합. 원유가 변동에 상대적으로 방어적.", "cost", 7)
        ),

        "tech", List.of(
            new StockInfo("AAPL", "Apple", "기술", 2_870_000L,
                "버핏이 '소비재'로 분류. 아이폰 생태계의 전환 비용은 역대 최강 해자.", "switching", 10),
            new StockInfo("VZ", "Verizon", "기술", 560_000L,
                "통신 인프라 과점. 안정적 배당과 필수 서비스 특성.", "regulatory", 7),
            new StockInfo("IBM", "IBM", "기술", 2_720_000L,
                "엔터프라이즈 IT 전환 비용이 높은 B2B 기업. 클라우드로 전환 중.", "switching", 6)
        ),

        "health", List.of(
            new StockInfo("JNJ", "Johnson & Johnson", "헬스케어", 2_160_000L,
                "의료기기·제약 복합 기업. 경기와 무관한 방어적 수요.", "brand", 9),
            new StockInfo("UNH", "UnitedHealth Group", "헬스케어", 7_560_000L,
                "미국 최대 건강보험사. 규모의 경제와 데이터 해자.", "cost", 9),
            new StockInfo("ABT", "Abbott Laboratories", "헬스케어", 1_510_000L,
                "의료기기·진단·영양 포트폴리오. 다양한 헬스케어 해자 보유.", "brand", 8)
        ),

        "industrial", List.of(
            new StockInfo("CAT", "Caterpillar", "산업재", 4_590_000L,
                "건설·광업 장비 글로벌 1위. 딜러 네트워크가 복제 불가 해자.", "brand", 8),
            new StockInfo("DE", "John Deere", "산업재", 6_080_000L,
                "농기계 세계 1위. 정밀농업 소프트웨어로 전환 비용 급상승 중.", "switching", 9),
            new StockInfo("GE", "GE Aerospace", "산업재", 2_430_000L,
                "항공엔진 서비스 계약은 수십 년 현금흐름 보장. 극소수 과점 시장.", "switching", 8)
        ),

        "transport", List.of(
            new StockInfo("UNP", "Union Pacific", "운송·물류", 3_780_000L,
                "미국 서부 철도 복점. BNSF와 동일한 버핏 철학의 인프라 해자.", "regulatory", 10),
            new StockInfo("UPS", "UPS", "운송·물류", 1_890_000L,
                "물류 네트워크 복제 비용이 수십조. 전자상거래 성장 수혜.", "cost", 8),
            new StockInfo("FDX", "FedEx", "운송·물류", 3_240_000L,
                "글로벌 익일배송 네트워크. 높은 고정비 이후 레버리지 효과.", "cost", 7)
        ),

        "realestate", List.of(
            new StockInfo("AMT", "American Tower", "부동산", 2_700_000L,
                "통신 타워 REIT. 5G 확산으로 장기 임대 수요 보장.", "regulatory", 8),
            new StockInfo("PLD", "Prologis", "부동산", 1_650_000L,
                "물류 창고 세계 최대 REIT. 전자상거래가 수요를 영구 지지.", "cost", 8),
            new StockInfo("O", "Realty Income", "부동산", 900_000L,
                "월배당 REIT. 필수소매 장기임차로 경기 방어적 현금흐름.", "regulatory", 7)
        ),

        "utility", List.of(
            new StockInfo("NEE", "NextEra Energy", "유틸리티", 2_430_000L,
                "미국 최대 재생에너지 유틸리티. 규제된 독점 + 청정에너지 성장.", "regulatory", 9),
            new StockInfo("DUK", "Duke Energy", "유틸리티", 1_350_000L,
                "남동부 대형 전력 유틸리티. 안정적 배당과 인플레이션 연동 요금.", "regulatory", 8),
            new StockInfo("SO", "Southern Company", "유틸리티", 1_080_000L,
                "원자력 포함 통합 전력사. 규제 독점 + 장기 배당 성장.", "regulatory", 8)
        ),

        "materials", List.of(
            new StockInfo("LIN", "Linde", "소재·화학", 6_480_000L,
                "산업가스 세계 1위. 장기 공급계약과 파이프라인 인프라 해자.", "cost", 9),
            new StockInfo("APD", "Air Products", "소재·화학", 3_510_000L,
                "수소 경제 선도 + 산업가스 강자. 설비 투자 규모가 진입장벽.", "cost", 8),
            new StockInfo("NUE", "Nucor", "소재·화학", 1_890_000L,
                "미국 최대 철강사. 전기로 저비용 구조로 사이클 극복.", "cost", 7)
        )
    );
}
