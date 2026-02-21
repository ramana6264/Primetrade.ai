import { useEffect, useState } from 'react';

const initialValues = {
  title: '',
  description: '',
  status: 'todo',
  dueDate: '',
};

function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editingTask) {
      setValues(initialValues);
      return;
    }

    setValues({
      title: editingTask.title || '',
      description: editingTask.description || '',
      status: editingTask.status || 'todo',
      dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
    });
  }, [editingTask]);

  const handleChange = (event) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!values.title.trim()) {
      setError('Title is required');
      return;
    }

    await onSubmit({
      ...values,
      dueDate: values.dueDate || null,
    });

    if (!editingTask) {
      setValues(initialValues);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl bg-white p-4 shadow">
      <h2 className="text-lg font-semibold text-slate-900">
        {editingTask ? 'Edit Task' : 'Create Task'}
      </h2>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <input
        name="title"
        value={values.title}
        onChange={handleChange}
        placeholder="Task title"
        className="w-full rounded-md border border-slate-300 px-3 py-2"
      />
      <textarea
        name="description"
        value={values.description}
        onChange={handleChange}
        placeholder="Description"
        className="w-full rounded-md border border-slate-300 px-3 py-2"
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <select
          name="status"
          value={values.status}
          onChange={handleChange}
          className="rounded-md border border-slate-300 px-3 py-2"
        >
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <input
          type="date"
          name="dueDate"
          value={values.dueDate}
          onChange={handleChange}
          className="rounded-md border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          {editingTask ? 'Update Task' : 'Add Task'}
        </button>
        {editingTask && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
