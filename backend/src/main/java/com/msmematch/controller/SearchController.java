package com.msmematch.controller;

import com.msmematch.domain.User;
import com.msmematch.dto.SearchDtos.*;
import com.msmematch.service.SearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/search")
@CrossOrigin(origins = "*")
public class SearchController {

    private final SearchService searchService;

    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }

    @PostMapping("/businesses")
    public ResponseEntity<List<BusinessView>> searchBusinessesForInvestor(
            @AuthenticationPrincipal User user,
            @RequestBody InvestorSearchBusinessesRequest request
    ) {
        return ResponseEntity.ok(searchService.searchBusinessesForInvestor(user.getId(), request));
    }

    @PostMapping("/investors")
    public ResponseEntity<List<InvestorView>> searchInvestorsForBusiness(
            @AuthenticationPrincipal User user,
            @RequestBody BusinessSearchInvestorsRequest request
    ) {
        return ResponseEntity.ok(searchService.searchInvestorsForBusiness(user.getId(), request));
    }
}

