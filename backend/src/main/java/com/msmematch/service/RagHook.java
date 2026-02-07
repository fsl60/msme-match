package com.msmematch.service;

import com.msmematch.domain.BusinessProfile;
import com.msmematch.domain.InvestorProfile;
import org.springframework.stereotype.Component;

/**
 * Placeholder for future RAG/embedding integration.
 *
 * For the MVP this does nothing, but service layer code can call into it
 * when investment theses or business descriptions are created/updated,
 * so we have a clear seam to plug in vectorization later.
 */
@Component
public class RagHook {

    public void onInvestorProfileUpdated(InvestorProfile investorProfile) {
        // no-op for now
    }

    public void onBusinessProfileUpdated(BusinessProfile businessProfile) {
        // no-op for now
    }
}

