import React from "react";

interface AppHeaderProps {
  toDo: number;
  done: number;
}

const AppHeader: React.FC<AppHeaderProps> = ({ toDo, done }) => (
  <div className="app-header d-flex">
    <h1>Todo List</h1>
    <h2>{toDo} more to do, {done} done</h2>
  </div>
);

export default AppHeader; 