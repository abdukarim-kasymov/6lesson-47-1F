import { useState, useEffect } from "react";
import { $api } from "../../api/api";

const initialState = {
    title: "",
    description: "",
};

export const Form = () => {
    const [form, setForm] = useState(initialState);

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const createTodo = async () => {
        try {
            const { data } = await $api.post("/todos", form);
            return data;
        } catch (err) {
            console.error("Ошибка при создании задачи: ", err);
        }
    };

    return <div></div>;
};
