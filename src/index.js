import React, {Component} from "react";
import ReactDom from 'react-dom';
import AppHeader from "./components/app-header";
import TodoList from "./components/todo-list";
import SearchPanel from "./components/search-panel";
import ItemStatusFilter from "./components/item-status-filter";

import './index.css';
import AddTodoListItem from "./components/add-todo-list-item";

class App extends Component {

    maxId = 3;

    state = {
        todoData: [
            {label: 'Drink Coffee', important: false, id: 1},
            {label: 'Make Awesome App', important: true, id: 2},
            {label: 'Have a lunch', important: false, id: 3},
        ],
    };

    onTodoListItemDeleted = (id) => {
        this.setState(({ todoData }) => {
            const newTodoData = todoData.filter((data) => data.id !== id);
            return {
                todoData: newTodoData,
            };
        });
    };

    onAddListItem = (newItem) => {
        if (typeof newItem === 'string' && newItem.trim().length > 0) {
            this.setState(({ todoData }) => {
                const newId = ++this.maxId;
                console.log('maxId' + this.maxId);
                const newElement = {label: newItem, important: false, id: newId};
                const newTodoData = [...todoData, newElement];
                return {
                    todoData: newTodoData,
                }
            });
        }
    };

    render() {
        const { todoData } = this.state;

        return (
            <div className="todo-app">
                <AppHeader toDo={1} done={3} />
                <div className="top-panel d-flex">
                    <SearchPanel />
                    <ItemStatusFilter />
                </div>
                <TodoList
                    todos={todoData}
                    onTodoListItemDeleted={ this.onTodoListItemDeleted }
                />
                <AddTodoListItem
                    onAddListItem={ this.onAddListItem }
                />
            </div>
        );
    }
}

ReactDom.render(<App />, document.getElementById('root'));