package com.berkshire.portfolio.controller;

import com.berkshire.portfolio.dto.PortfolioDtos.PortfolioRequest;
import com.berkshire.portfolio.dto.PortfolioDtos.PortfolioResponse;
import com.berkshire.portfolio.service.PortfolioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolio")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:4173"})
public class PortfolioController {

    private final PortfolioService portfolioService;

    /**
     * POST /api/portfolio/build
     * Build a Berkshire-principles-aligned portfolio from budget + sector selections.
     */
    @PostMapping("/build")
    public ResponseEntity<PortfolioResponse> buildPortfolio(
        @Valid @RequestBody PortfolioRequest request
    ) {
        PortfolioResponse portfolio = portfolioService.buildPortfolio(request);
        return ResponseEntity.ok(portfolio);
    }

    /**
     * GET /api/portfolio/sectors
     * Returns available sector IDs (useful for frontend validation).
     */
    @GetMapping("/sectors")
    public ResponseEntity<?> getSectors() {
        return ResponseEntity.ok(
            com.berkshire.portfolio.model.StockInfo.UNIVERSE.keySet()
        );
    }
}
