function TaskList({ tasks }) {
  return (
    <div className="mt-4">
      {tasks.map((task) => (
        <div key={task._id} className="card mb-2">
          <div className="card-body">
            <h5>{task.title}</h5>
            <p>Status: {task.status}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;