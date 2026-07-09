package com.suchet.taskflow.service.impl;

import com.suchet.taskflow.entity.Task;
import com.suchet.taskflow.entity.User;
import com.suchet.taskflow.exception.ResourceNotFoundException;
import com.suchet.taskflow.repository.TaskRepository;
import com.suchet.taskflow.repository.UserRepository;
import com.suchet.taskflow.service.ValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ValidationServiceImpl implements ValidationService {

    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    @Override
    public User getUser(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    @Override
    public User getUserByEmail(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    @Override
    public Task getTask(Long id) {

        return taskRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Task not found"));
    }

    @Override
    public void validateEmailNotExists(String email) {

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email already registered");
        }
    }
}