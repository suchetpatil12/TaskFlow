package com.suchet.taskflow.service;

import com.suchet.taskflow.dto.AuthResponse;
import com.suchet.taskflow.dto.LoginRequest;
import com.suchet.taskflow.dto.RegisterRequest;

public interface AuthenticationService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}