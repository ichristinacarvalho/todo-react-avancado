# ✅ Todo React Avançado

![Prévia do Todo React Avançado](src/assets/preview.png)

=> <a href="[https://ichristinacarvalho.github.io/todo-react-avancado/](https://ichristinacarvalho.github.io/todo-react-avancado/)">Acesse o site</a>

Bem-vindo ao repositório do **Todo React Avançado**, uma aplicação de gerenciamento de tarefas desenvolvida em **React** com foco em organização de código, gerenciamento de estado global via **Context API**, **custom hooks** e componentização limpa.

---

## 🚀 Funcionalidades & Arquitetura

- **Gerenciamento de Estado com Context API**: Centralização da lógica e dos dados das tarefas no `TodoContext.jsx`, evitando *prop drilling*.
- **Custom Hooks**: Pasta `hooks/` dedicada para reutilização e separação da lógica de negócio da interface.
- **Componentização Modular**:
  - `TodoForm.jsx`: Formulário para adição de novas tarefas.
  - `TodoList.jsx`: Listagem dinâmica das tarefas.
  - `TodoItem.jsx`: Exibição e interação individual de cada item.
  - `TodoFilters.jsx`: Filtros para visualização e organização das tarefas.
- **Qualidade de Código**: Configuração com **ESLint** (`eslint.config.js`) para padronização e boas práticas.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando:

- **React (JSX)**: Biblioteca principal para criação da interface e dos componentes.
- **Context API & Custom Hooks**: Gerenciamento de estado e lógica reutilizável.
- **CSS3**: Estilização da aplicação (`App.css` e `index.css`).
- **ESLint**: Linter para manter a padronização e qualidade do código.
- **Node.js / npm**: Gerenciamento de dependências e execução do ambiente de desenvolvimento.
- **Git & GitHub**: Controle de versão e publicação.

---

## 📂 Estrutura do Projeto

```text
todo-react-avancado/
│
├── public/                 # Arquivos públicos e estáticos
├── src/
│   ├── assets/             # Imagens e recursos visuais
│   ├── components/
│   │   ├── TodoFilters.jsx
│   │   ├── TodoForm.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── context/
│   │   └── TodoContext.jsx
│   ├── hooks/              # Hooks customizados
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
└── package.json
```

---

## ⚙️ Como Executar Localmente

Siga os passos abaixo para rodar o projeto na sua máquina:

1. Clone o repositório:
   ```bash
   git clone https://github.com/ichristinacarvalho/todo-react-avancado.git
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd todo-react-avancado
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço exibido no terminal.

---

## 👩‍💻 Autora

Desenvolvido por **Isabella Carvalho**.
