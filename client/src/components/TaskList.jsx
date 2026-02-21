import { formatDate } from '../utils/formatDate';

function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return <p className="rounded-xl bg-white p-4 text-sm text-slate-500 shadow">No tasks found.</p>;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <article key={task._id} className="rounded-xl bg-white p-4 shadow">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-900">{task.title}</h3>
              <p className="text-sm text-slate-600">{task.description || 'No description'}</p>
              <div className="mt-2 flex gap-4 text-xs text-slate-500">
                <span>Status: {task.status}</span>
                <span>Due: {formatDate(task.dueDate)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(task)}
                className="rounded-md bg-amber-500 px-3 py-1 text-xs font-medium text-white hover:bg-amber-400"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task._id)}
                className="rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
