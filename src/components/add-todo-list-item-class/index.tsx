import React, {Component, ChangeEvent, FormEvent} from "react";
import './add-todo-list-item-class.css';

interface AddTodoListItemProps {
  onAddListItem: (label: string) => void;
}

interface AddTodoListItemState {
  label: string;
}

export default class AddTodoListItem extends Component<AddTodoListItemProps, AddTodoListItemState> {
  state: AddTodoListItemState = {
    label: '',
  };

  onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      label: e.target.value
    });
  };

  onSubmit = (e: FormEvent<HTMLFormElement>) => {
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