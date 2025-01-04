import React from "react";
import './search-panel.css';

const SearchPanel = ({onSearchChange, searchText}) => {
    const onTextChange = (e) => {
        onSearchChange(e.target.value);
    }
    return (
        <input type="text"
               className="form-control search-input"
               placeholder="type to search"
               onChange={ onTextChange }
               value={ searchText}
        />
    );
};

export default SearchPanel;