import { useContext, memo } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoItemComponent({ todo }) {
  const { toggleTodo, removeTodo } = useContext(TodoContext);

  return (
    <li className={todo.completed ? "completed" : ""}>
      <span onClick={() => toggleTodo(todo.id)} style={{ cursor: "pointer" }}>
        {todo.text}
      </span>
      <button onClick={() => removeTodo(todo.id)}>X</button>
    </li>
  );
}

export const TodoItem = memo(TodoItemComponent);
