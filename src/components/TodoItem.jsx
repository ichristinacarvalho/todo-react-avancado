import { useContext, memo } from "react";
import { TodoContext } from "../context/TodoContext";

export const TodoItem = memo(function TodoItem({ tarefa }) {
    const { concluirTarefa, removerTarefa } = useContext(TodoContext);

    return (
        <li>
            <input
                type="checkbox"
                checked={tarefa.concluida}
                onChange={() => concluirTarefa(tarefa.id)}
            />
            <span className={tarefa.concluida ? "concluida" : ""}>{tarefa.texto}</span>
            <button onClick={() => removerTarefa(tarefa.id)}>Remover tarefa</button>
        </li>
    );
});
