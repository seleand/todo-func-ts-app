import React, { useState } from "react";
import ReactDom from 'react-dom';
import AppHeader from "./components/app-header";
import TodoList, { Todo } from "./components/todo-list";
import SearchPanel from "./components/search-panel";
import ItemStatusFilter from "./components/item-status-filter";

import './index.css';
import AddTodoListItem from "./components/add-todo-list-item-class";

const App: React.FC = () => {
  const [todoData, setTodoData] = useState<Todo[]>([
    {label: 'Drink Coffee', important: false, done: false, id: 1},
    {label: 'Make Awesome App', important: true, done: false, id: 2},
    {label: 'Have a lunch', important: false, done: false, id: 3},
  ]);
  const [searchText, setSearchText] = useState('');
  const [statusFilterValue, setStatusFilterValue] = useState(0);
  const [maxId, setMaxId] = useState(3);

  const onSearchChange = (searchText: string) => {
    setSearchText(searchText);
  };

  const onStatusFilterChange = (val: number) => {
    setStatusFilterValue(val);
  };

  const onTodoListItemDeleted = (id: number) => {
    setTodoData(todoData => todoData.filter((data) => data.id !== id));
  };

  const toggleProperty = (arr: Todo[], id: number, propName: keyof Todo): Todo[] => {
    const idx = arr.findIndex((el) => el.id === id);
    const element = arr[idx];
    const newElement = { ...element, [propName]: !element[propName] };
    return [...arr.slice(0, idx), newElement, ...arr.slice(idx + 1)];
  };

  const onToggleImportant = (id: number) => {
    setTodoData(todoData => toggleProperty(todoData, id, 'important'));
  };

  const onToggleDone = (id: number) => {
    setTodoData(todoData => toggleProperty(todoData, id, 'done'));
  };

  const onAddListItem = (label: string) => {
    if (typeof label === 'string' && label.trim().length > 0) {
      setTodoData(todoData => {
        const newId = maxId + 1;
        setMaxId(newId);
        const newElement: Todo = {label, important: false, done: false, id: newId};
        return [...todoData, newElement];
      });
    }
  };

  const calculateFilteredTodoData = (todoData: Todo[], searchText: string, statusFilterValue: number) => {
    let newTodoData = [...todoData];
    if (statusFilterValue === 1) {
      newTodoData = newTodoData.filter((el) => !el.done);
    }
    if (statusFilterValue === 2) {
      newTodoData = newTodoData.filter((el) => el.done);
    }
    if (typeof searchText === 'string' && searchText.trim().length > 0) {
      newTodoData = newTodoData.filter((el) => el.label.indexOf(searchText) !== -1);
    }
    return newTodoData;
  };

  const todoCount = todoData.filter((el) => !el.done).length;
  const doneCount = todoData.filter((el) => el.done).length;
  const filteredTodoData = calculateFilteredTodoData(todoData, searchText, statusFilterValue);

  return (
    <div className="todo-app">
      <AppHeader toDo={todoCount} done={doneCount} />
      <div className="top-panel d-flex">
        <SearchPanel
          onSearchChange={onSearchChange}
          searchText={searchText}
        />
        <ItemStatusFilter
          statusFilterValue={statusFilterValue}
          onStatusFilterChange={onStatusFilterChange}
        />
      </div>
      <TodoList
        todos={filteredTodoData}
        onTodoListItemDeleted={ onTodoListItemDeleted }
        onToggleImportant={ onToggleImportant }
        onToggleDone={ onToggleDone }
      />
      <AddTodoListItem
        onAddListItem={ onAddListItem }
      />
    </div>
  );
};

ReactDom.render(<App />, document.getElementById('root')); 