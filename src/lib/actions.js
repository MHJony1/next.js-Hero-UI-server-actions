import { resolve } from "styled-jsx/css";
import { postTask } from "./tasks";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const createATask = async (formData) => {
    "use server";
    // const title = formData.get('title');
    // const description = formData.get('description');
    // const priority = formData.get('priority');
    // const status = formData.get('status');
    // const assignedTo = formData.get('assignedTo');

    // const newTask = {
    //     title,
    //     description,
    //     priority,
    //     status,
    //     assignedTo
    // }

    const newTask = Object.fromEntries(formData.entries());

    console.log('Adding a task with name:', newTask);

    const res = await postTask(newTask);
    if(res.ok){
        revalidatePath('/tasks');
    }
    return res;

}


export const  addNewTask = async (formData) => {
    "use server";
    const newTask = Object.fromEntries(formData.entries());

    console.log('Adding a task with name:', newTask);

    const res = await postTask(newTask);
    if(res.ok){
        revalidatePath('/tasks/new');
        redirect('/tasks');
    }
    return res;     
}
