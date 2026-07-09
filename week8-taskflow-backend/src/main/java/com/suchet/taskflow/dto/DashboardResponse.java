package com.suchet.taskflow.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class DashboardResponse {

    private long totalTasks;

    private long myTasks;

    private long todoTasks;

    private long inProgressTasks;

    private long reviewTasks;

    private long completedTasks;

    private long overdueTasks;

    private long highPriorityTasks;

    private long mediumPriorityTasks;

    private long lowPriorityTasks;

    private double completionPercentage;
    private List<TaskResponse> recentTasks;

}