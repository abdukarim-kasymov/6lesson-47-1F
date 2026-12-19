import { useEffect, useState } from "react";
import { $api } from "../../api/api";
import { Todo } from "../Todo/Todo";

export const TodoList = () => {
    const [todos, setTodos] = useState([]);

    const getTodos = async () => {
        try {
            const { data } = await $api.get("/todos");
            setTodos(data);
        } catch (err) {
            console.error("Ошибка при получении задач: ", err);
        }
    };

    useEffect(() => {
        getTodos();
    }, []);
    

    return (
        <ul>
            {todos.map((todo) => (
                <Todo key={todo.id} {...todo} />
            ))}
        </ul>
    );
};
