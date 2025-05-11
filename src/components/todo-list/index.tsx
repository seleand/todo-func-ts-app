import React from "react";
import TodoListItem from "../todo-list-item";
import './todo-list.css';

export interface Todo {
  label: string;
  important: boolean;
  done: boolean;
  id: number;
}

interface TodoListProps {
  todos: Todo[];
  onTodoListItemDeleted: (id: number) => void;
  onToggleImportant: (id: number) => void;
  onToggleDone: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onTodoListItemDeleted, onToggleImportant, onToggleDone }) => {
  const elements = todos.map(item => {
    const {id, ...itemProps} = item;
    return (
      <li key={id} className='list-group-item'>
        <TodoListItem
          {...itemProps}
          onDeleted={ () => onTodoListItemDeleted(id) }
          onToggleImportant={ () => onToggleImportant(id) }
          onToggleDone={ () => onToggleDone(id) }
        />
      </li>
    );
  });
  return (
    <ul className='list-group todo-list'>
      { elements }
    </ul>
  );
};

export default TodoList; 