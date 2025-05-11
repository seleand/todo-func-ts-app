import React, { useState, ChangeEvent, FormEvent } from "react";
import './add-todo-list-item-class.css';

interface AddTodoListItemProps {
  onAddListItem: (label: string) => void;
}

const AddTodoListItem: React.FC<AddTodoListItemProps> = ({ onAddListItem }) => {
  const [label, setLabel] = useState('');

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLabel(e.target.value);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAddListItem(label);
    setLabel('');
  };

  return (
    <form className="top-panel d-flex" onSubmit={onSubmit}>
      <input
        type="text"
        onChange={onInputChange}
        className="form-control add_item-input"
        placeholder="New item"
        value={label}
      />
      <button className="btn btn-outline-success btn-sm">Add</button>
    </form>
  );
};

export default AddTodoListItem; 