package com.suchet.taskflow.service.impl;

import com.suchet.taskflow.dto.AuthResponse;
import com.suchet.taskflow.dto.LoginRequest;
import com.suchet.taskflow.dto.RegisterRequest;
import com.suchet.taskflow.entity.User;
import com.suchet.taskflow.enums.Role;
import com.suchet.taskflow.repository.UserRepository;
import com.suchet.taskflow.security.JwtService;
import com.suchet.taskflow.service.AuthenticationService;
import com.suchet.taskflow.service.ValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final ValidationService validationService;

    @Override
    public AuthResponse register(RegisterRequest request) {

        validationService.validateEmailNotExists(request.getEmail());

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .build();

        repository.save(user);

        return buildAuthResponse(user);
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = validationService.getUserByEmail(request.getEmail());

        return buildAuthResponse(user);
    }

    private AuthResponse buildAuthResponse(User user) {

        String token = jwtService.generateToken(user);

        return AuthResponse.builder()
                .accessToken(token)
                .refreshToken("")
                .tokenType("Bearer")
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())   // NEW
                .build();
    }
}