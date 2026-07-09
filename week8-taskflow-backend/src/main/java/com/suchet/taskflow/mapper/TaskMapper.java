package com.suchet.taskflow.mapper;

import com.suchet.taskflow.dto.TaskResponse;
import com.suchet.taskflow.entity.Task;

public class TaskMapper {

    private TaskMapper() {
    }

    public static TaskResponse toResponse(Task task) {

        return TaskResponse.builder()

                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .priority(task.getPriority())
                .status(task.getStatus())
                .dueDate(task.getDueDate())
                .createdAt(task.getCreatedAt())
                .updatedAt(task.getUpdatedAt())
                .createdBy(
                        task.getCreatedBy() != null
                                ? task.getCreatedBy().getFullName()
                                : null
                )
                .assignedTo(
                        task.getAssignedTo() != null
                                ? task.getAssignedTo().getFullName()
                                : null
                )
                .build();
    }
}