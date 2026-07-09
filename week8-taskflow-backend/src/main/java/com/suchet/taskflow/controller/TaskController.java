package com.suchet.taskflow.controller;

import com.suchet.taskflow.dto.ApiResponse;
import com.suchet.taskflow.dto.TaskRequest;
import com.suchet.taskflow.dto.TaskResponse;
import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import com.suchet.taskflow.service.TaskService;
import com.suchet.taskflow.util.ResponseBuilder;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public ApiResponse<TaskResponse> createTask(
            @Valid @RequestBody TaskRequest request) {

        return ResponseBuilder.success(
                "Task Created Successfully",
                taskService.createTask(request)
        );
    }

    @GetMapping
    public ApiResponse<Page<TaskResponse>> getAllTasks(

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "5") int size,

            @RequestParam(defaultValue = "id") String sortBy,

            @RequestParam(defaultValue = "asc") String direction,

            @RequestParam(required = false) TaskStatus status,

            @RequestParam(required = false) Priority priority,

            @RequestParam(required = false) String keyword

    ) {

        return ResponseBuilder.success(
                "Tasks Retrieved Successfully",
                taskService.getAllTasks(
                        page,
                        size,
                        sortBy,
                        direction,
                        status,
                        priority,
                        keyword
                )
        );
    }

    @GetMapping("/{id}")
    public ApiResponse<TaskResponse> getTask(@PathVariable Long id) {

        return ResponseBuilder.success(
                "Task Retrieved Successfully",
                taskService.getTaskById(id)
        );
    }

    @GetMapping("/my")
    public ApiResponse<Page<TaskResponse>> getMyTasks(

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "5") int size,

            @RequestParam(defaultValue = "id") String sortBy,

            @RequestParam(defaultValue = "asc") String direction

    ) {

        return ResponseBuilder.success(
                "My Tasks Retrieved Successfully",
                taskService.getMyTasks(
                        page,
                        size,
                        sortBy,
                        direction
                )
        );
    }

    @PutMapping("/{id}")
    public ApiResponse<TaskResponse> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request) {

        return ResponseBuilder.success(
                "Task Updated Successfully",
                taskService.updateTask(id, request)
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<String> deleteTask(@PathVariable Long id) {

        taskService.deleteTask(id);

        return ResponseBuilder.success(
                "Task Deleted Successfully",
                "Deleted"
        );
    }
}