import React from "react";
import './add-todo-list-item.css';

const AddTodoListItem = ({ onAddListItem }) => {
    const onClickAddListItem = () => {
        const inputElement = document.getElementById("addItemInput");
        const inputValue = inputElement.value;
        inputElement.value = '';
        onAddListItem(inputValue);
    }
    return (
        <div className="top-panel d-flex">
            <input type="text"
                   id="addItemInput"
                   className="form-control add_item-input"
                   placeholder="New item" />
            <button type="button"
                    className="btn btn-outline-success btn-sm"
                    onClick={ onClickAddListItem}
            >
                    Add
            </button>
        </div>
    );
}

export default AddTodoListItem;