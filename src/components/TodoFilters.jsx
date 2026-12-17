import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export function TodoFilters() {
    const { filtro, setFiltro } = useContext(TodoContext);

    return(
        <div>
            <button className={filtro === "todas" ? "ativo" : ""} 
            onClick={() => setFiltro("todas")}>Todas</button>

            <button className={filtro === "pendentes" ? "ativo" : ""} 
            onClick={() => setFiltro("pendentes")}>Pendentes</button>

            <button className={filtro === "concluidas" ? "ativo" : ""}
            onClick={() => setFiltro("concluidas")}>Concluídas</button>
        </div>
    )
}