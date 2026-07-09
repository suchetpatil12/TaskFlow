package com.suchet.taskflow.service.impl;

import com.suchet.taskflow.dto.DashboardResponse;
import com.suchet.taskflow.entity.User;
import com.suchet.taskflow.enums.Priority;
import com.suchet.taskflow.enums.TaskStatus;
import com.suchet.taskflow.repository.TaskRepository;
import com.suchet.taskflow.service.DashboardService;
import com.suchet.taskflow.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final TaskRepository taskRepository;

    @Override
    public DashboardResponse getDashboard() {

        User currentUser = SecurityUtil.getCurrentUser();

        System.out.println("========================================");
        System.out.println("INSIDE DASHBOARD SERVICE");
        System.out.println("CURRENT USER = " + currentUser);
        System.out.println("========================================");

        if (currentUser == null) {
            throw new RuntimeException("Current User is NULL");
        }

        long totalTasks =
                taskRepository.countByCreatedBy(currentUser);

        long todoTasks =
                taskRepository.countByCreatedByAndStatus(
                        currentUser,
                        TaskStatus.TODO
                );

        long inProgressTasks =
                taskRepository.countByCreatedByAndStatus(
                        currentUser,
                        TaskStatus.IN_PROGRESS
                );

        long reviewTasks =
                taskRepository.countByCreatedByAndStatus(
                        currentUser,
                        TaskStatus.REVIEW
                );

        long completedTasks =
                taskRepository.countByCreatedByAndStatus(
                        currentUser,
                        TaskStatus.COMPLETED
                );

        long overdueTasks =
                taskRepository.countByCreatedByAndDueDateBeforeAndStatusNot(
                        currentUser,
                        LocalDate.now(),
                        TaskStatus.COMPLETED
                );

        long highPriorityTasks =
                taskRepository.countByCreatedByAndPriority(
                        currentUser,
                        Priority.HIGH
                );

        long mediumPriorityTasks =
                taskRepository.countByCreatedByAndPriority(
                        currentUser,
                        Priority.MEDIUM
                );

        long lowPriorityTasks =
                taskRepository.countByCreatedByAndPriority(
                        currentUser,
                        Priority.LOW
                );

        double completionPercentage =
                totalTasks == 0
                        ? 0
                        : ((double) completedTasks / totalTasks) * 100;

        return DashboardResponse.builder()
                .totalTasks(totalTasks)
                .myTasks(totalTasks)
                .todoTasks(todoTasks)
                .inProgressTasks(inProgressTasks)
                .reviewTasks(reviewTasks)
                .completedTasks(completedTasks)
                .overdueTasks(overdueTasks)
                .highPriorityTasks(highPriorityTasks)
                .mediumPriorityTasks(mediumPriorityTasks)
                .lowPriorityTasks(lowPriorityTasks)
                .completionPercentage(
                        Math.round(completionPercentage * 100.0) / 100.0
                )
                .build();
    }
}