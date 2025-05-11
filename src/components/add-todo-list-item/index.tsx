import React, { FormEvent } from "react";
import './add-todo-list-item.css';

interface AddTodoListItemFuncProps {
  onAddListItem: (label: string) => void;
}

const AddTodoListItemFunc: React.FC<AddTodoListItemFuncProps> = ({ onAddListItem }) => {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inputElement = document.getElementById("addItemInput") as HTMLInputElement;
    const inputValue = inputElement.value;
    inputElement.value = '';
    onAddListItem(inputValue);
  };

  return (
    <form className="top-panel d-flex"
          onSubmit={onSubmit}>
      <input type="text"
             id="addItemInput"
             className="form-control add_item-input"
             placeholder="New item" />
      <button
        className="btn btn-outline-success btn-sm"
      >
        Add
      </button>
    </form>
  );
};

export default AddTodoListItemFunc; 