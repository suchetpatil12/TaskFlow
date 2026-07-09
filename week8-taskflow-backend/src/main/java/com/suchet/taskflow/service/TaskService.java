package com.suchet.taskflow.service;

import com.suchet.taskflow.dto.TaskRequest;
import com.suchet.taskflow.dto.TaskResponse;
import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import org.springframework.data.domain.Page;

import java.util.List;

public interface TaskService {

    TaskResponse createTask(TaskRequest request);

    Page<TaskResponse> getAllTasks(
            int page,
            int size,
            String sortBy,
            String direction,
            TaskStatus status,
            Priority priority,
            String keyword
    );

    TaskResponse getTaskById(Long id);

    TaskResponse updateTask(Long id, TaskRequest request);

    void deleteTask(Long id);

    Page<TaskResponse> getMyTasks(
            int page,
            int size,
            String sortBy,
            String direction
    );
}