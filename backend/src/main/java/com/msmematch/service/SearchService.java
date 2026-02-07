package com.msmematch.service;

import com.msmematch.domain.*;
import com.msmematch.dto.SearchDtos.*;
import com.msmematch.repository.BusinessProfileRepository;
import com.msmematch.repository.InvestorProfileRepository;
import com.msmematch.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SearchService {

    private final UserRepository userRepository;
    private final InvestorProfileRepository investorProfileRepository;
    private final BusinessProfileRepository businessProfileRepository;

    public SearchService(
            UserRepository userRepository,
            InvestorProfileRepository investorProfileRepository,
            BusinessProfileRepository businessProfileRepository
    ) {
        this.userRepository = userRepository;
        this.investorProfileRepository = investorProfileRepository;
        this.businessProfileRepository = businessProfileRepository;
    }

    @Transactional(readOnly = true)
    public List<BusinessView> searchBusinessesForInvestor(Long userId, InvestorSearchBusinessesRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (user.getRole() != UserRole.INVESTOR) {
            throw new AccessDeniedException("Only investors can search businesses");
        }

        InvestorProfile investor = investorProfileRepository.findByUser(user)
                .orElseThrow(() -> new IllegalStateException("Investor profile not found"));

        if (request.industry() == null || request.industry().isBlank()) {
            throw new IllegalArgumentException("Industry is required when searching businesses");
        }

        List<BusinessProfile> candidates = businessProfileRepository.searchForInvestor(
                request.industry(),
                investor.getInvestmentRangeMax()
        );

        return candidates.stream()
                .filter(b -> matchesInvestorRules(investor, b, request.location()))
                .map(this::toBusinessView)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<InvestorView> searchInvestorsForBusiness(Long userId, BusinessSearchInvestorsRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (user.getRole() != UserRole.BUSINESS) {
            throw new AccessDeniedException("Only businesses can search investors");
        }

        BusinessProfile business = businessProfileRepository.findByUser(user)
                .orElseThrow(() -> new IllegalStateException("Business profile not found"));

        String industry = request.industry() != null ? request.industry() : business.getIndustry();
        BigDecimal funding = business.getFundingRequired();

        List<InvestorProfile> candidates = investorProfileRepository
                .findByPreferredIndustriesContainingIgnoreCaseAndInvestmentRangeMinLessThanEqualAndInvestmentRangeMaxGreaterThanEqual(
                        industry,
                        funding,
                        funding
                );

        return candidates.stream()
                .filter(inv -> matchesBusinessRules(business, inv))
                .map(this::toInvestorView)
                .collect(Collectors.toList());
    }

    private boolean matchesInvestorRules(InvestorProfile investor, BusinessProfile business, String optionalLocation) {
        if (optionalLocation != null && !optionalLocation.isBlank()) {
            return business.getLocation() != null
                    && business.getLocation().equalsIgnoreCase(optionalLocation);
        }
        return true;
    }

    private boolean matchesBusinessRules(BusinessProfile business, InvestorProfile investor) {
        BigDecimal funding = business.getFundingRequired();
        if (funding.compareTo(investor.getInvestmentRangeMin()) < 0 ||
                funding.compareTo(investor.getInvestmentRangeMax()) > 0) {
            return false;
        }
        if (!containsIndustry(investor.getPreferredIndustries(), business.getIndustry())) {
            return false;
        }
        return isRiskCompatible(investor.getRiskAppetite(), business.getStage());
    }

    private boolean containsIndustry(String commaSeparatedIndustries, String industry) {
        if (commaSeparatedIndustries == null || commaSeparatedIndustries.isBlank()) {
            return false;
        }
        String target = industry.toLowerCase();
        String[] parts = commaSeparatedIndustries.split(",");
        for (String part : parts) {
            if (part.trim().equalsIgnoreCase(target)) {
                return true;
            }
        }
        return false;
    }

    private boolean isRiskCompatible(RiskAppetite appetite, BusinessStage stage) {
        return switch (appetite) {
            case LOW -> stage == BusinessStage.GROWTH;
            case MEDIUM -> stage == BusinessStage.EARLY || stage == BusinessStage.GROWTH;
            case HIGH -> true;
        };
    }

    private BusinessView toBusinessView(BusinessProfile b) {
        return new BusinessView(
                b.getId(),
                b.getBusinessName(),
                b.getIndustry(),
                b.getLocation(),
                b.getFundingRequired(),
                b.getRevenueRange(),
                b.getStage(),
                b.getBusinessDescription()
        );
    }

    private InvestorView toInvestorView(InvestorProfile i) {
        return new InvestorView(
                i.getId(),
                i.getName(),
                i.getPreferredIndustries(),
                i.getPreferredLocation(),
                i.getInvestmentRangeMin(),
                i.getInvestmentRangeMax(),
                i.getRiskAppetite(),
                i.getInvestmentThesis()
        );
    }
}

