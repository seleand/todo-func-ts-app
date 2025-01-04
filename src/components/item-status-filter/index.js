import React, {Component} from 'react';
import './item-status-filter.css';

export default class ItemStatusFilter extends Component {
    render() {
        const {statusFilterValue, onStatusFilterChange} = this.props;
        const classNameAll = 'btn ' + (statusFilterValue===0 ? 'btn-info' : 'btn-outline-secondary');
        const classNameActive = 'btn ' + (statusFilterValue===1 ? 'btn-info' : 'btn-outline-secondary');
        const classNameDone = 'btn ' + (statusFilterValue===2 ? 'btn-info' : 'btn-outline-secondary');
        return (
            <div className="btn-group">
                <button type="button"
                        className={classNameAll}
                        onClick={() => onStatusFilterChange(0)}
                >All</button>
                <button type="button"
                        className={classNameActive}
                        onClick={() => onStatusFilterChange(1)}
                >Active</button>
                <button type="button"
                        className={classNameDone}
                        onClick={() => onStatusFilterChange(2)}
                >Done</button>
            </div>
        );
    }
}
