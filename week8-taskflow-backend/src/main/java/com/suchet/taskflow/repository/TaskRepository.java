package com.suchet.taskflow.repository;

import com.suchet.taskflow.entity.Task;
import com.suchet.taskflow.entity.User;
import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;

public interface TaskRepository extends JpaRepository<Task, Long> {

    Page<Task> findByStatus(TaskStatus status, Pageable pageable);

    Page<Task> findByPriority(Priority priority, Pageable pageable);

    Page<Task> findByTitleContainingIgnoreCase(String keyword, Pageable pageable);

    Page<Task> findByCreatedBy(User user, Pageable pageable);
    long countByCreatedBy(User user);

    long countByCreatedByAndStatus(User user, TaskStatus status);

    long countByCreatedByAndPriority(User user, Priority priority);

    long countByCreatedByAndDueDateBeforeAndStatusNot(
            User user,
            LocalDate date,
            TaskStatus status
    );

}