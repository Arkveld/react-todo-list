import { useState } from "react";

function TodoForm({ onAddTodo }) {
  //! -------- Variable d'état --------

  //? 1) --- État pour le champ de saisie
  const [inputValue, setInputValue] = useState("");

  //? -------- Fonctions --------
  const handleSubmit = (e) => {
    e.preventDefault();

    //On igore si le champ est vide ou ne contient que des espaces
    if (inputValue.trim() === "") return;

    onAddTodo(inputValue.trim());

    //On vide le champ texte
    setInputValue("");
  };

  //! ----- Rendu -----
  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Entrez une tâche..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit" className="btn-add">
        Ajouter
      </button>
    </form>
  );
}

export default TodoForm;
