package com.msmematch.domain;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "investor_profiles")
public class InvestorProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, precision = 19, scale = 2)
    private BigDecimal investmentRangeMin;

    @Column(nullable = false, precision = 19, scale = 2)
    private BigDecimal investmentRangeMax;

    /**
     * Comma-separated list of preferred industries for MVP simplicity.
     * This can be normalized later if needed.
     */
    @Column(nullable = false, length = 512)
    private String preferredIndustries;

    @Column
    private String preferredLocation;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RiskAppetite riskAppetite;

    /**
     * Free-text field intended for future RAG/embedding.
     */
    @Lob
    @Column(nullable = false)
    private String investmentThesis;

    public InvestorProfile() {
    }

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getInvestmentRangeMin() {
        return investmentRangeMin;
    }

    public void setInvestmentRangeMin(BigDecimal investmentRangeMin) {
        this.investmentRangeMin = investmentRangeMin;
    }

    public BigDecimal getInvestmentRangeMax() {
        return investmentRangeMax;
    }

    public void setInvestmentRangeMax(BigDecimal investmentRangeMax) {
        this.investmentRangeMax = investmentRangeMax;
    }

    public String getPreferredIndustries() {
        return preferredIndustries;
    }

    public void setPreferredIndustries(String preferredIndustries) {
        this.preferredIndustries = preferredIndustries;
    }

    public String getPreferredLocation() {
        return preferredLocation;
    }

    public void setPreferredLocation(String preferredLocation) {
        this.preferredLocation = preferredLocation;
    }

    public RiskAppetite getRiskAppetite() {
        return riskAppetite;
    }

    public void setRiskAppetite(RiskAppetite riskAppetite) {
        this.riskAppetite = riskAppetite;
    }

    public String getInvestmentThesis() {
        return investmentThesis;
    }

    public void setInvestmentThesis(String investmentThesis) {
        this.investmentThesis = investmentThesis;
    }
}

