import { useEffect, useState } from "react";
import { api } from "../api/api";

export const useTodos = () => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTodos = async () => {
        try {
            setLoading(true);
            const res = await api.get('/todos');
            setTodos(res.data);
        } catch (err) {
            setError('Не удалось загрузить задачи');
        } finally {
            setLoading(false);
        }
    };

    const addTodo = async (title) => {
        try {
            const newTodo = { title, completed: false };
            const res = await api.post('/todos', newTodo);
            setTodos((prev) => [...prev, res.data]);
            return res.data;
        } catch (err) {
            throw new Error('Ошибка при создании задачи');
        }
    };

    const deleteTodo = async (id) => {
        try {
            await api.delete(`/todos/${id}`);
            setTodos((prev) => prev.filter((todo) => todo.id !== id));
        } catch {
            throw new Error
        }
    };

    const toggleTodo = async (id) => {
        setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    };





    useEffect(() => {
        fetchTodos();
    }, []);

    return { todos, loading, error, addTodo, deleteTodo, toggleTodo, refetch: fetchTodos };
};