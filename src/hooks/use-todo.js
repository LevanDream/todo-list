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

    useEffect(() => {
        fetchTodos();
    }, []);

    return { todos, loading, error, addTodo, refetch: fetchTodos };
};
