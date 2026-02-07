package com.msmematch.repository;

import com.msmematch.domain.BusinessProfile;
import com.msmematch.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface BusinessProfileRepository extends JpaRepository<BusinessProfile, Long> {

    Optional<BusinessProfile> findByUser(User user);

    /**
     * Investor -> Businesses rule-based search:
     * - Same industry (case-insensitive)
     * - fundingRequired <= investor.max
     * Location filter is applied in the service layer.
     */
    @Query("""
            SELECT b
            FROM BusinessProfile b
            WHERE LOWER(b.industry) = LOWER(:industry)
              AND b.fundingRequired <= :maxFunding
            """)
    List<BusinessProfile> searchForInvestor(
            @Param("industry") String industry,
            @Param("maxFunding") BigDecimal maxFunding
    );

    List<BusinessProfile> findByIndustryIgnoreCaseAndFundingRequiredLessThanEqual(
            String industry,
            BigDecimal maxFunding
    );

    List<BusinessProfile> findByIndustryIgnoreCaseAndFundingRequiredBetween(
            String industry,
            BigDecimal minFunding,
            BigDecimal maxFunding
    );
}

