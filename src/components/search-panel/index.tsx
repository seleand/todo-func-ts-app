import React from "react";
import './search-panel.css';

interface SearchPanelProps {
  onSearchChange: (value: string) => void;
  searchText: string;
}

const SearchPanel: React.FC<SearchPanelProps> = ({onSearchChange, searchText}) => {
  const onTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  };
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