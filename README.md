# 버크셔 포트폴리오 빌더

워런 버핏의 버크셔 해서웨이 투자 원칙을 기반으로 나만의 주식 포트폴리오를 설계하는 풀스택 앱입니다.

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| 프론트엔드 | Vite + React + TypeScript + Recharts |
| 백엔드 | Spring Boot 3.3 (Java 21) |
| 통신 | REST API (JSON) |

## 버크셔 투자 원칙 적용

1. **경제적 해자(Moat)** — 브랜드, 전환비용, 비용우위, 네트워크, 규제 해자 기업 우선
2. **현금 보유** — 투자 성향에 따라 10~30% 현금 보유 (탄약 확보)
3. **집중 투자** — 섹터당 최대 2개 종목 (광범위 분산이 아닌 집중)
4. **장기 관점** — 리밸런싱 가이드도 분기 점검, 5년 이상 보유 권장
5. **이해 가능한 사업** — 버핏 점수가 높은 이해하기 쉬운 기업 우선 선정

## 실행 방법

### 백엔드 (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
# 또는
mvn spring-boot:run
```

서버가 `http://localhost:8080` 에서 실행됩니다.

### 프론트엔드 (Vite + React)

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 으로 접속합니다.

## API 명세

### POST /api/portfolio/build

**Request:**
```json
{
  "budgetKrw": 10000000,
  "selectedSectors": ["finance", "consumer", "tech"],
  "riskProfile": "BALANCED"
}
```

**riskProfile 옵션:**
- `CONSERVATIVE` — 현금 30%, 방어주 중심
- `BALANCED` — 현금 20%, 균형 포트폴리오
- `GROWTH` — 현금 10%, 성장주 비중 확대

**Response:**
```json
{
  "totalBudgetKrw": 10000000,
  "investedAmountKrw": 7850000,
  "cashReserveKrw": 2150000,
  "cashReservePercent": 21.5,
  "sectorAllocations": [...],
  "rebalancingGuidelines": [...],
  "principlesApplied": [...]
}
```

### GET /api/portfolio/sectors

사용 가능한 섹터 ID 목록 반환.

## 지원 섹터

| ID | 한국어 | 대표 종목 |
|----|--------|-----------|
| finance | 금융·보험 | BAC, AXP, MCO |
| consumer | 소비재 | KO, KHC, PG |
| energy | 에너지 | OXY, CVX, PSX |
| tech | 기술 | AAPL, VZ, IBM |
| health | 헬스케어 | JNJ, UNH, ABT |
| industrial | 산업재 | CAT, DE, GE |
| transport | 운송·물류 | UNP, UPS, FDX |
| realestate | 부동산 | AMT, PLD, O |
| utility | 유틸리티 | NEE, DUK, SO |
| materials | 소재·화학 | LIN, APD, NUE |

## 다음 단계 (로드맵)

- [ ] 실시간 주가 연동 (Alpha Vantage / Yahoo Finance API)
- [ ] 포트폴리오 저장 (DB 연동)
- [ ] 주가 변동 후 리밸런싱 필요 여부 알림
- [ ] 포트폴리오 백테스트 (과거 수익률 시뮬레이션)
- [ ] PDF 포트폴리오 리포트 출력

## 주의사항

이 앱은 교육 및 참고 목적으로만 사용하세요. 실제 투자 결정은 공인 투자 전문가와 상담 후 내리세요.
