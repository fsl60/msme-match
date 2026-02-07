package com.msmematch.dto;

import com.msmematch.domain.BusinessStage;
import com.msmematch.domain.RiskAppetite;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public class AuthDtos {

    public record LoginRequest(
            @Email @NotBlank String email,
            @NotBlank String password
    ) {
    }

    public record AuthResponse(
            String token,
            String role
    ) {
    }

    public record InvestorRegistrationRequest(
            @Email @NotBlank String email,
            @NotBlank String password,
            @NotBlank String name,
            @NotNull @Positive BigDecimal investmentRangeMin,
            @NotNull @Positive BigDecimal investmentRangeMax,
            @NotBlank String preferredIndustries,
            String preferredLocation,
            @NotNull RiskAppetite riskAppetite,
            @NotBlank String investmentThesis
    ) {
    }

    public record BusinessRegistrationRequest(
            @Email @NotBlank String email,
            @NotBlank String password,
            @NotBlank String businessName,
            @NotBlank String industry,
            @NotBlank String location,
            @NotNull @Positive BigDecimal fundingRequired,
            String revenueRange,
            @NotNull BusinessStage stage,
            @NotBlank String businessDescription
    ) {
    }
}

