import React, {Component} from "react";
import './add-todo-list-item-class.css';

export default class AddTodoListItem extends Component {

    state = {
        label: '',
    }

    onInputChange = (e) => {
        this.setState({
            label: e.target.value
        });
    };

    onSubmit = (e) => {
        e.preventDefault();
        const { onAddListItem } = this.props;
        onAddListItem(this.state.label);
        this.setState({label: ''});
    };

    render() {
        return (
            <form className="top-panel d-flex"
                  onSubmit={ this.onSubmit }>
                <input type="text"
                       onChange={this.onInputChange}
                       className="form-control add_item-input"
                       placeholder="New item"
                       value={this.state.label}
                />
                <button className="btn btn-outline-success btn-sm">
                    Add
                </button>
            </form>
        );

    }
}
