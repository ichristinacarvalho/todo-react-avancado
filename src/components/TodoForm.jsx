import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoForm() {
    const [texto, setTexto] = useState("");
    const { addTarefa } = useContext(TodoContext);

    function handleSubmit(e) {
        e.preventDefault();

        if (texto.trim() === "") {
            return;
        }
        addTarefa(texto);
        setTexto("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text"
                placeholder="Adicione a sua tarefa."
                value={texto}
                onChange={(e) => setTexto(e.target.value) }
            />
            <button type="submit">Adicionar tarefa</button>
        </form>
    );
}

