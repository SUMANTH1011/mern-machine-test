export default function TaskList({ tasks }) {

  const grouped = tasks.reduce((acc, task) => {
    const agent = task.assignedTo?.name || "Unknown";
    if (!acc[agent]) acc[agent] = [];
    acc[agent].push(task);
    return acc;
  }, {});

  return (
    <div className="mt-4">
      <h4>Distributed Tasks</h4>

      {Object.keys(grouped).map((agent, index) => (
        <div key={index} className="card shadow mb-3">
          <div className="card-header bg-secondary text-white">
            {agent}
          </div>
          <div className="card-body">
            {grouped[agent].map(task => (
              <div key={task._id} className="border p-2 mb-2">
                <strong>{task.firstName}</strong><br/>
                Phone: {task.phone}<br/>
                Notes: {task.notes}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
