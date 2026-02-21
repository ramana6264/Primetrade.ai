import { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useAuth } from '../hooks/useAuth';
import { useTasks } from '../hooks/useTasks';

function DashboardPage() {
  const { user, saveProfile } = useAuth();
  const { tasks, isLoading, error, fetchTasks, addTask, editTask, removeTask } = useTasks();
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [profileValues, setProfileValues] = useState({ name: '', bio: '' });
  const [profileMessage, setProfileMessage] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    setProfileValues({
      name: user?.name || '',
      bio: user?.bio || '',
    });
  }, [user]);

  const handleTaskSubmit = async (payload) => {
    if (editingTask) {
      await editTask(editingTask._id, payload);
      setEditingTask(null);
      return;
    }

    await addTask(payload);
  };

  const handleFilter = async (event) => {
    event.preventDefault();
    await fetchTasks({ search, status });
  };

  const handleProfileUpdate = async (event) => {
    event.preventDefault();
    setProfileMessage('');

    if (!profileValues.name.trim()) {
      setProfileMessage('Name is required');
      return;
    }

    await saveProfile(profileValues);
    setProfileMessage('Profile updated successfully');
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl p-4">
      <Navbar />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-6 lg:col-span-1">
          <form onSubmit={handleProfileUpdate} className="space-y-3 rounded-xl bg-white p-4 shadow">
            <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
            {profileMessage && <p className="text-sm text-green-700">{profileMessage}</p>}
            <input
              value={profileValues.name}
              onChange={(event) =>
                setProfileValues((prev) => ({
                  ...prev,
                  name: event.target.value,
                }))
              }
              placeholder="Name"
              className="w-full rounded-md border border-slate-300 px-3 py-2"
            />
            <textarea
              value={profileValues.bio}
              onChange={(event) =>
                setProfileValues((prev) => ({
                  ...prev,
                  bio: event.target.value,
                }))
              }
              placeholder="Bio"
              className="w-full rounded-md border border-slate-300 px-3 py-2"
            />
            <button className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">
              Save Profile
            </button>
          </form>

          <TaskForm
            onSubmit={handleTaskSubmit}
            editingTask={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </section>

        <section className="space-y-4 lg:col-span-2">
          <form onSubmit={handleFilter} className="grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by title"
              className="rounded-md border border-slate-300 px-3 py-2 sm:col-span-2"
            />
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2"
            >
              <option value="">All Statuses</option>
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <div className="sm:col-span-3">
              <button className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
                Apply Filters
              </button>
            </div>
          </form>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {isLoading ? (
            <p className="text-sm text-slate-500">Loading tasks...</p>
          ) : (
            <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={removeTask} />
          )}
        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
