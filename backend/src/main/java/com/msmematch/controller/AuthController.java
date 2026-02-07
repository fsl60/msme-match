package com.msmematch.controller;

import com.msmematch.dto.AuthDtos.*;
import com.msmematch.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register/investor")
    public ResponseEntity<AuthResponse> registerInvestor(@Valid @RequestBody InvestorRegistrationRequest request) {
        return ResponseEntity.ok(authService.registerInvestor(request));
    }

    @PostMapping("/register/business")
    public ResponseEntity<AuthResponse> registerBusiness(@Valid @RequestBody BusinessRegistrationRequest request) {
        return ResponseEntity.ok(authService.registerBusiness(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}

