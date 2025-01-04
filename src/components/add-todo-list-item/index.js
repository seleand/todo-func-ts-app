import React from "react";
import './add-todo-list-item.css';

const AddTodoListItemFunc = ({ onAddListItem }) => {

    const onSubmit = (e) => {
        e.preventDefault();
        const inputElement = document.getElementById("addItemInput");
        const inputValue = inputElement.value;
        inputElement.value = '';
        onAddListItem(inputValue);
    }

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
}

export default AddTodoListItemFunc;