import { Form } from "../components/Form/Form";
import { TodoList } from "../components/TodoList/TodoList";
import { useTodos } from "../hooks/useTodos";

export const App = () => {
    const { addTodo, todos } = useTodos();

    return (
        <div>
            <Form onSubmit={addTodo} />
            <TodoList todos={todos} />
        </div>
    );
};
