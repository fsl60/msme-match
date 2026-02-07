package com.msmematch.repository;

import com.msmematch.domain.InvestorProfile;
import com.msmematch.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface InvestorProfileRepository extends JpaRepository<InvestorProfile, Long> {

    Optional<InvestorProfile> findByUser(User user);

    List<InvestorProfile> findByPreferredIndustriesContainingIgnoreCase(String industry);

    List<InvestorProfile> findByPreferredIndustriesContainingIgnoreCaseAndInvestmentRangeMinLessThanEqualAndInvestmentRangeMaxGreaterThanEqual(
            String industry,
            BigDecimal min,
            BigDecimal max
    );
}

