import { ActionIcon, Button, Checkbox, Container, Flex, Loader, Paper, Stack, Text, TextInput } from "@mantine/core";
import { useTodos } from "../hooks/use-todo";
import { useForm } from "react-hook-form";
import { Add, Trash } from "iconsax-reactjs";
import { useState } from "react";

export const Todo = () => {
    const { todos, loading, addTodo, deleteTodo, toggleTodo } = useTodos();
    const [checked, setChecked] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            title: ''
        }
    });

    const onSubmit = async (data) => {
        try {
            await addTodo(data.title);
            reset();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTodo(id);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Container mt={'md'}>
            <Stack>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Flex gap={'md'} align={'flex-start'}>
                        <TextInput
                            placeholder="Введите задачу"
                            w={'100%'}
                            error={errors.title?.message}
                            {...register("title", {
                                required: "Название задачи обязательно",
                                minLength: {
                                    value: 2,
                                    message: "Минимум 2 символа"
                                }
                            })}
                        />
                        <Button
                            type="submit"
                            leftSection={<Add />}
                            loading={isSubmitting}
                            w={200}
                        >
                            Добавить
                        </Button>
                    </Flex>
                </form>

                <Paper withBorder p={'md'}>
                    {loading ? (
                        <Flex justify="center"><Loader size="sm" /></Flex>
                    ) : todos.length === 0 ? (
                        <Text c="dimmed" ta="center">Задач пока нет</Text>
                    ) : (
                        <Stack gap="sm">
                            {todos.map((todo) => (
                                <Flex key={todo.id} align="center" justify="space-between" gap="sm">
                                    <Flex align="center" gap="sm">
                                        <Checkbox checked={todo.completed} key={todo.id} onChange={() => toggleTodo(todo.id)} />
                                        <Text td={todo.completed ? 'line-through' : 'none'} opacity={todo.completed ? '0.3' : '1'}>
                                            {todo.title}
                                        </Text>
                                    </Flex>
                                    <ActionIcon
                                        color="red"
                                        variant="subtle"
                                        onClick={() => handleDelete(todo.id)}
                                    >
                                        <Trash size={18} />
                                    </ActionIcon>
                                </Flex>
                            ))}
                        </Stack>
                    )}
                </Paper>
            </Stack>
        </Container>
    );
};