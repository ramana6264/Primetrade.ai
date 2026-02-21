import { useCallback, useState } from 'react';

import { createTask, deleteTask, getTasks, updateTask } from '../services/taskService';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async (params = {}) => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getTasks(params);
      setTasks(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addTask = useCallback(async (payload) => {
    const created = await createTask(payload);
    setTasks((prev) => [created, ...prev]);
  }, []);

  const editTask = useCallback(async (taskId, payload) => {
    const updated = await updateTask(taskId, payload);
    setTasks((prev) => prev.map((task) => (task._id === taskId ? updated : task)));
  }, []);

  const removeTask = useCallback(async (taskId) => {
    await deleteTask(taskId);
    setTasks((prev) => prev.filter((task) => task._id !== taskId));
  }, []);

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    addTask,
    editTask,
    removeTask,
  };
}
