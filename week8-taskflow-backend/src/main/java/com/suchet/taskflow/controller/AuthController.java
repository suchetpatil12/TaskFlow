package com.suchet.taskflow.controller;

import com.suchet.taskflow.dto.ApiResponse;
import com.suchet.taskflow.dto.AuthResponse;
import com.suchet.taskflow.dto.LoginRequest;
import com.suchet.taskflow.dto.RegisterRequest;
import com.suchet.taskflow.service.AuthenticationService;
import com.suchet.taskflow.util.ResponseBuilder;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService authenticationService;

    @PostMapping("/register")
    public ApiResponse<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        return ResponseBuilder.success(
                "User Registered Successfully",
                authenticationService.register(request)
        );
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        return ResponseBuilder.success(
                "Login Successful",
                authenticationService.login(request)
        );
    }
}