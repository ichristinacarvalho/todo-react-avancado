import { createContext, useState, useCallback } from "react"; //importa as ferramentas nativas do react
import {useLocalStorage} from "../hooks/useLocalStorage";

export const TodoContext = createContext(); //cria um canal vazio e o export é para que os outros arquivos consigam importar e se conectar 

export function TodoProvider({ children }) { //a prop children representa qualquer componente filho que for colocado dentro de mim no app.js
    const [todos, setTodos] = useLocalStorage("tarefas", []); //cria o estado principal dentro do provider e todos guarda o array atual de tarefas (começando vazio []) e setTodos é a função que vamos usar para atualizar essa lista e avisar o React para redesenhar a tela
    const [filtro, setFiltro] = useState("todas");

    //Função para adicionar a tarefa
    const addTarefa = useCallback((nomeTarefa) => {
        const novaTarefa = {
            id: Date.now(),
            texto: nomeTarefa,
            concluida: false
        };
        setTodos((prev) => [...prev, novaTarefa]);
    }, [setTodos]);

    //Função de conclusão de tarefa
    const concluirTarefa = useCallback((id) => {
        setTodos((prev) =>
            prev.map((tarefa) => {
                if (tarefa.id === id) {
                    return { ...tarefa, concluida: !tarefa.concluida };
                }
                return tarefa;
            })
        );
    }, [setTodos]);

    //Função de remover tarefa
    const removerTarefa = useCallback((id) => {
        setTodos((prev) => prev.filter((tarefa) => tarefa.id !== id));
    }, [setTodos]);

    return (
        <TodoContext.Provider value={{ todos, addTarefa, concluirTarefa, removerTarefa, filtro, setFiltro }}> {children} </TodoContext.Provider> //tudo colocado dentro do value fica disponível o quadro branco para qualquer componente filho ler ou executar sem precisar passar props de mão em mão o {children} faz com que todos os componentes embrulhados pelo TodoProvider sejam renderizados normalmente na tela, apenas ganhando acesso ao sinal do contexto
    );
}
