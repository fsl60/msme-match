package com.msmematch.service;

import com.msmematch.domain.*;
import com.msmematch.dto.AuthDtos.*;
import com.msmematch.repository.BusinessProfileRepository;
import com.msmematch.repository.InvestorProfileRepository;
import com.msmematch.repository.UserRepository;
import com.msmematch.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final InvestorProfileRepository investorProfileRepository;
    private final BusinessProfileRepository businessProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RagHook ragHook;

    public AuthService(
            UserRepository userRepository,
            InvestorProfileRepository investorProfileRepository,
            BusinessProfileRepository businessProfileRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            RagHook ragHook
    ) {
        this.userRepository = userRepository;
        this.investorProfileRepository = investorProfileRepository;
        this.businessProfileRepository = businessProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.ragHook = ragHook;
    }

    @Transactional
    public AuthResponse registerInvestor(InvestorRegistrationRequest request) {
        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new IllegalArgumentException("Email already in use");
        }

        User user = new User(
                request.email(),
                passwordEncoder.encode(request.password()),
                UserRole.INVESTOR
        );
        userRepository.save(user);

        InvestorProfile profile = new InvestorProfile();
        profile.setUser(user);
        profile.setName(request.name());
        profile.setInvestmentRangeMin(request.investmentRangeMin());
        profile.setInvestmentRangeMax(request.investmentRangeMax());
        profile.setPreferredIndustries(request.preferredIndustries());
        profile.setPreferredLocation(request.preferredLocation());
        profile.setRiskAppetite(request.riskAppetite());
        profile.setInvestmentThesis(request.investmentThesis());
        investorProfileRepository.save(profile);

        ragHook.onInvestorProfileUpdated(profile);

        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getRole().name());
    }

    @Transactional
    public AuthResponse registerBusiness(BusinessRegistrationRequest request) {
        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new IllegalArgumentException("Email already in use");
        }

        User user = new User(
                request.email(),
                passwordEncoder.encode(request.password()),
                UserRole.BUSINESS
        );
        userRepository.save(user);

        BusinessProfile profile = new BusinessProfile();
        profile.setUser(user);
        profile.setBusinessName(request.businessName());
        profile.setIndustry(request.industry());
        profile.setLocation(request.location());
        profile.setFundingRequired(request.fundingRequired());
        profile.setRevenueRange(request.revenueRange());
        profile.setStage(request.stage());
        profile.setBusinessDescription(request.businessDescription());
        businessProfileRepository.save(profile);

        ragHook.onBusinessProfileUpdated(profile);

        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getRole().name());
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getRole().name());
    }
}

