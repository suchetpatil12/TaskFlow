package com.suchet.taskflow.controller;

import com.suchet.taskflow.dto.ApiResponse;
import com.suchet.taskflow.dto.DashboardResponse;
import com.suchet.taskflow.service.DashboardService;
import com.suchet.taskflow.util.ResponseBuilder;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ApiResponse<DashboardResponse> getDashboard() {

        return ResponseBuilder.success(
                "Dashboard Loaded Successfully",
                dashboardService.getDashboard()
        );
    }
}