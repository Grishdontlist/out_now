import { useState } from "react";
import { useForm } from "@mantine/form";
import type { TaskCreateDto } from "../types/task";
import { Group, Paper, Textarea, TextInput, Title } from "@mantine/core";
import { api } from "../config/api";

function CreateTaskForm(){
    const [message, setMessage] = useState("");

    const form = useForm<TaskCreateDto>({ // need to match all the inputs like id names to the field names here. Its just displaying initial values now;
        initialValues: {
            userId: 2,
            title: "",
            description: "",
        },
    });

    const handleSubmit = async (values: TaskCreateDto) => {
        try {
            const response = await api.post("/ForumTasks", values);
            setMessage("Task created successfully!");
            form.reset();
            console.log("Task created:", response.data);
        } catch (error) {
            setMessage("Failed to create task.");
            console.error("Something went wrong while adding task.", error);
        }
    };
    return (
        <Group justify="center" mt="x1">
            <Paper
            shadow="sm"
            radius="md"
            p="lg"
            withBorder
            style={{width :"100", maxWidth:"400"}}
            >
                <Title
                    order ={3} ta ="center" mb="md">
                        Create Task
                </Title>
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <TextInput
                    label="Task Title"
                    placeholder="Enter task title"
                    key={form.key("title")}
                    {...form.getInputProps("title")}
                    />
                    <Textarea
                    mt="md"
                    label="Task Description"
                    placeholder="Enter task description"
                    key={form.key("description")}
                    {...form.getInputProps("description")}
                    />
                    <Group justify="center" mt="md">
                        <button type="submit">Create Task</button>
                    </Group>

                </form>
                {message &&(
                    <p style={{ marginTop: '1rem', textAlign: 'center' }}>{message}</p>
                )}
   
            </Paper>
        </Group>
    )

} 
export default CreateTaskForm;