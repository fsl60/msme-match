package com.msmematch.domain;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "business_profiles")
public class BusinessProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    @Column(nullable = false)
    private String businessName;

    @Column(nullable = false)
    private String industry;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false, precision = 19, scale = 2)
    private BigDecimal fundingRequired;

    @Column
    private String revenueRange;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BusinessStage stage;

    /**
     * Free-text field intended for future RAG/embedding.
     */
    @Lob
    @Column(nullable = false)
    private String businessDescription;

    public BusinessProfile() {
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

    public String getBusinessName() {
        return businessName;
    }

    public void setBusinessName(String businessName) {
        this.businessName = businessName;
    }

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public BigDecimal getFundingRequired() {
        return fundingRequired;
    }

    public void setFundingRequired(BigDecimal fundingRequired) {
        this.fundingRequired = fundingRequired;
    }

    public String getRevenueRange() {
        return revenueRange;
    }

    public void setRevenueRange(String revenueRange) {
        this.revenueRange = revenueRange;
    }

    public BusinessStage getStage() {
        return stage;
    }

    public void setStage(BusinessStage stage) {
        this.stage = stage;
    }

    public String getBusinessDescription() {
        return businessDescription;
    }

    public void setBusinessDescription(String businessDescription) {
        this.businessDescription = businessDescription;
    }
}

