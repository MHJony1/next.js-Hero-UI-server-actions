
// src/lib/tasks.js
import tasksData from "../data/tasks.json"; 

export const getTaks = async () => {
    return tasksData; 
};


export const postTask = async(newTask) => {
    newTask.id = tasksData.length + 1;
    tasksData.push(newTask);
    return {ok: true, message: "Task added successfully."};
}