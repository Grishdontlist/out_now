export interface TaskCreateDto {
    userId: number;
    title: string;
    description: string;
}
export interface TaskDto {
    taskId: number;
    userId: number;
    taskTitle: string;
    taskDescription: string;
    createdDate: string;
    updatedDate: string;    
    
}