import { Button, Checkbox, Container, Flex, Loader, Paper, Stack, Text, TextInput } from "@mantine/core";
import { useTodos } from "../hooks/use-todo";
import { useForm } from "react-hook-form";
import { Add } from "iconsax-reactjs";

export const Todo = () => {
    const { todos, loading, addTodo } = useTodos();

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
                                <Flex key={todo.id} align="center" gap="sm">
                                    <Checkbox checked={todo.completed} readOnly />
                                    <Text td={todo.completed ? 'line-through' : 'none'}>
                                        {todo.title}
                                    </Text>
                                </Flex>
                            ))}
                        </Stack>
                    )}
                </Paper>
            </Stack>
        </Container>
    );
};
