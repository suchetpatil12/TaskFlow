package com.suchet.taskflow.dto;

import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TaskRequest {

    @NotBlank
    private String title;

    private String description;

    private Priority priority;

    private TaskStatus status;

    private LocalDate dueDate;

    private Long assignedTo;

}