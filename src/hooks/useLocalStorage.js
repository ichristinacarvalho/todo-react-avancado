import { useState, useEffect } from "react";

export function useLocalStorage(chave, valorInicial) {

    const [valor, setValor] = useState(() => {
        const busca = localStorage.getItem(chave);
        return busca ? JSON.parse(busca) : valorInicial;
    });

    useEffect(() => {
        localStorage.setItem(chave, JSON.stringify(valor));
    }, [chave, valor]);
    return [valor, setValor];
}