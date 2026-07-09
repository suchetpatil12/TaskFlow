package com.suchet.taskflow.dto;

import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class TaskResponse {

    private Long id;

    private String title;

    private String description;

    private Priority priority;

    private TaskStatus status;

    private LocalDate dueDate;

    private String createdBy;

    private String assignedTo;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}