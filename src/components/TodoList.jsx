import { useContext, useMemo } from "react";
import { TodoContext } from "../context/TodoContext";
import { TodoItem } from "./TodoItem";

export function TodoList() {
    const { todos, filtro } = useContext(TodoContext);

    const tarefasFiltradas = useMemo(() => {
        return todos.filter((tarefa) => {
            if (filtro === "concluidas") return tarefa.concluida;
            if (filtro === "pendentes") return !tarefa.concluida;
            return true;
        });
    }, [todos, filtro]);

    return (
        <ul>
            {tarefasFiltradas.map((tarefa) => (
                <TodoItem key={tarefa.id} tarefa={tarefa} />
            ))}
        </ul>
    );
}
