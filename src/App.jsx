import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
  //! -------- Variable d'état --------

  //? 1) --- État de la liste des tâches
  const [todos, setTodos] = useState([
    { id: 1, text: "Tâche 1...", completed: false },
    { id: 2, text: "Tâche 2...", completed: false },
  ]);

  //? 2) --- État pour le champ de saisie
  //const [inputValue, setInputValue] = useState("");

  //? 3) --- Fonction activée lors de la soumission du formulaire
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    //On ajoute la nouvelle tâche(agent mutateur) sans modifier le tableau existant
    setTodos([...todos, newTodo]);
  };

  //? 4) --- Basculer l'état terminé / non terminé
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  //? 5) --- Supprimer une tâche
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  //! ----- Rendu -----
  return (
    /** Container **/
    <div className="app-container">
      <h1>To Do List</h1>
      {/*Zone d'ajout*/}
      <TodoForm onAddTodo={handleAddTodo} />

      <h2>Liste des tâches</h2>
      {/*Liste statique pour le moment*/}
      {todos.length === 0 ? (
        <p className="empty-message">Aucune tâche pour le monent</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggleComplete={handleToggleComplete}
              onDeleteTodo={handleDeleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
export default App;
