package com.suchet.taskflow.service;

import com.suchet.taskflow.entity.Task;
import com.suchet.taskflow.entity.User;

public interface ValidationService {

    User getUser(Long id);

    User getUserByEmail(String email);

    Task getTask(Long id);

    void validateEmailNotExists(String email);
}