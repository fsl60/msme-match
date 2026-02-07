package com.msmematch.dto;

import com.msmematch.domain.BusinessStage;
import com.msmematch.domain.RiskAppetite;

import java.math.BigDecimal;

public class SearchDtos {

    public record InvestorView(
            Long id,
            String name,
            String preferredIndustries,
            String preferredLocation,
            BigDecimal investmentRangeMin,
            BigDecimal investmentRangeMax,
            RiskAppetite riskAppetite,
            String investmentThesis
    ) {
    }

    public record BusinessView(
            Long id,
            String businessName,
            String industry,
            String location,
            BigDecimal fundingRequired,
            String revenueRange,
            BusinessStage stage,
            String businessDescription
    ) {
    }

    public record InvestorSearchBusinessesRequest(
            String industry,
            String location
    ) {
    }

    public record BusinessSearchInvestorsRequest(
            String industry
    ) {
    }
}

