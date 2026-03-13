import "./Dashboard.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard({ tasks }) {
  const { state } = useContext(AuthContext);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 
    ? Math.round((completedTasks / totalTasks) * 100) 
    : 0;

  return (
    <div className="dashboard">
      <div className="container">
        <p className="label">DASHBOARD</p>

        <h1 className="title">
          Hey, <span>{state.user?.name}</span>
        </h1>

        <p className="email">{state.user?.email}</p>

        {/* STATS */}
        <div className="stats">
          <div className="card">
            <h2 className="purple">{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="card">
            <h2 className="green">{completedTasks}</h2>
            <p>Completed</p>
          </div>

          <div className="card">
            <h2 className="red">{pendingTasks}</h2>
            <p>Pending</p>
          </div>
        </div>

        {/* PROGRESS */}
        <div className="progress-card">
          <div className="progress-header">
            <p>Completion Rate</p>
            <p className="percent">{completionRate}%</p>
          </div>

          <div className="progress-bar">
            <div 
              className="progress" 
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;