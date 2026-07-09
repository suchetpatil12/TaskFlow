package com.suchet.taskflow.service.impl;

import com.suchet.taskflow.dto.TaskRequest;
import com.suchet.taskflow.dto.TaskResponse;
import com.suchet.taskflow.entity.Task;
import com.suchet.taskflow.entity.User;
import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import com.suchet.taskflow.mapper.TaskMapper;
import com.suchet.taskflow.repository.TaskRepository;
import com.suchet.taskflow.service.TaskService;
import com.suchet.taskflow.service.ValidationService;
import com.suchet.taskflow.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final ValidationService validationService;

    @Override
    public TaskResponse createTask(TaskRequest request) {

        User assignedUser = null;

        if (request.getAssignedTo() != null) {
            assignedUser = validationService.getUser(request.getAssignedTo());
        }

        User currentUser = SecurityUtil.getCurrentUser();

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority())
                .status(request.getStatus() == null
                        ? TaskStatus.TODO
                        : request.getStatus())
                .dueDate(request.getDueDate())
                .assignedTo(assignedUser)
                .createdBy(currentUser)
                .build();

        return TaskMapper.toResponse(taskRepository.save(task));
    }

    @Override
    public Page<TaskResponse> getAllTasks(
            int page,
            int size,
            String sortBy,
            String direction,
            TaskStatus status,
            Priority priority,
            String keyword) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Task> tasks;

        if (status != null) {
            tasks = taskRepository.findByStatus(status, pageable);

        } else if (priority != null) {
            tasks = taskRepository.findByPriority(priority, pageable);

        } else if (keyword != null && !keyword.isBlank()) {
            tasks = taskRepository.findByTitleContainingIgnoreCase(keyword, pageable);

        } else {
            tasks = taskRepository.findAll(pageable);
        }

        return tasks.map(TaskMapper::toResponse);
    }

    @Override
    public TaskResponse getTaskById(Long id) {

        return TaskMapper.toResponse(validationService.getTask(id));
    }

    @Override
    public TaskResponse updateTask(Long id, TaskRequest request) {

        Task task = validationService.getTask(id);

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDueDate(request.getDueDate());

        if (request.getAssignedTo() != null) {
            task.setAssignedTo(validationService.getUser(request.getAssignedTo()));
        }

        return TaskMapper.toResponse(taskRepository.save(task));
    }

    @Override
    public void deleteTask(Long id) {

        Task task = validationService.getTask(id);

        taskRepository.delete(task);
    }

    @Override
    public Page<TaskResponse> getMyTasks(
            int page,
            int size,
            String sortBy,
            String direction) {

        User currentUser = SecurityUtil.getCurrentUser();

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        return taskRepository
                .findByCreatedBy(currentUser, pageable)
                .map(TaskMapper::toResponse);
    }
}