export interface DashboardResponse {

  totalTasks: number;

  myTasks: number;

  todoTasks: number;

  inProgressTasks: number;

  reviewTasks: number;

  completedTasks: number;

  overdueTasks: number;

  highPriorityTasks: number;

  mediumPriorityTasks: number;

  lowPriorityTasks: number;

  completionPercentage: number;

}

export interface ApiResponse<T> {

  success: boolean;

  message: string;

  data: T;

}