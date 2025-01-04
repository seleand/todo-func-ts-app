import React, {Component} from "react";
import ReactDom from 'react-dom';
import AppHeader from "./components/app-header";
import TodoList from "./components/todo-list";
import SearchPanel from "./components/search-panel";
import ItemStatusFilter from "./components/item-status-filter";

import './index.css';
import AddTodoListItem from "./components/add-todo-list-item-class";

class App extends Component {

    maxId = 3;

    state = {
        todoData: [
            {label: 'Drink Coffee', important: false, done: false, id: 1},
            {label: 'Make Awesome App', important: true, done: false, id: 2},
            {label: 'Have a lunch', important: false, done: false, id: 3},
        ],
        searchText: '',
        statusFilterValue: 0,
    };

    onSearchChange = (searchText) => {
        this.setState({searchText});
    };

    onStatusFilterChange = (val) => {
        this.setState({statusFilterValue: val});
    };

    onTodoListItemDeleted = (id) => {
        this.setState(({ todoData }) => {
            const newTodoData = todoData.filter((data) => data.id !== id);
            return {
                todoData: newTodoData,
            };
        });
    };

    toggleProperty(arr, id, propName) {
        const idx = arr.findIndex((el) => el.id === id);
        const element = arr[idx];
        const newElement = { ...element, [propName]: !element[propName]};
        return [...arr.slice(0, idx), newElement, ...arr.slice(idx + 1)];
    }

    onToggleImportant = (id) => {
        this.setState(({ todoData }) => {
            return {
                todoData: this.toggleProperty(todoData, id, 'important')
            }
        });
    };

    onToggleDone = (id) => {
        this.setState(({ todoData }) => {
            return {
                todoData: this.toggleProperty(todoData, id, 'done')
            }
        });
    };

    onAddListItem = (label) => {
        if (typeof label === 'string' && label.trim().length > 0) {
            this.setState(({ todoData }) => {
                const newId = ++this.maxId;
                const newElement = {label, important: false, done: false, id: newId};
                const newTodoData = [...todoData, newElement];
                return {
                    todoData: newTodoData,
                }
            });
        }
    };

    calculateFilteredTodoData(todoData, searchText, statusFilterValue) {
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
    }

    render() {
        const { todoData, searchText, statusFilterValue } = this.state;
        const todoCount = todoData.filter((el) => !el.done).length;
        const doneCount = todoData.filter((el) => el.done).length;


        const filteredTodoData = this.calculateFilteredTodoData(todoData, searchText, statusFilterValue);
        return (
            <div className="todo-app">
                <AppHeader toDo={todoCount} done={doneCount} />
                <div className="top-panel d-flex">
                    <SearchPanel
                        onSearchChange={this.onSearchChange}
                        searchText={this.state.searchText}
                    />
                    <ItemStatusFilter
                        statusFilterValue={this.state.statusFilterValue}
                        onStatusFilterChange={this.onStatusFilterChange}
                    />
                </div>
                <TodoList
                    todos={filteredTodoData}
                    onTodoListItemDeleted={ this.onTodoListItemDeleted }
                    onToggleImportant={ this.onToggleImportant }
                    onToggleDone={ this.onToggleDone }
                />
                <AddTodoListItem
                    onAddListItem={ this.onAddListItem }
                />
            </div>
        );
    }
}

ReactDom.render(<App />, document.getElementById('root'));