"use client";

import { useEffect, useMemo, useState } from "react";

type Status = "To Do" | "Doing" | "Completed" | "On Hold";
type Priority = "Low" | "Medium" | "High";

type Task = {
  _id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  dueDate?: string;
  member?: string;
  createdAt?: string;
  updatedAt?: string;
};

const API_URL = "http://localhost:3001";

const columns: Status[] = [
  "To Do",
  "Doing",
  "Completed",
  "On Hold",
];

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newStatus, setNewStatus] = useState<Status>("To Do");
  const [newPriority, setNewPriority] =
    useState<Priority>("Medium");

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // LOAD TASKS
  // =========================

  useEffect(() => {
    async function loadTasks() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/tasks`);

        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();

        setTasks(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load tasks:", error);

        setError(
          "Unable to connect to backend. Make sure backend is running on port 3001."
        );
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  // =========================
  // SEARCH
  // =========================

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [tasks, search]);

  // =========================
  // ADD TASK
  // =========================

  async function addTask() {
    if (!newTitle.trim()) return;

    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          description: newDescription.trim(),
          status: newStatus,
          priority: newPriority,
        }),
      });

      if (!response.ok) {
        throw new Error(
          `Failed to create task: ${response.status}`
        );
      }

      const createdTask = await response.json();

      setTasks((current) => [...current, createdTask]);

      setNewTitle("");
      setNewDescription("");
      setNewStatus("To Do");
      setNewPriority("Medium");
      setShowModal(false);
    } catch (error) {
      console.error("Failed to create task:", error);

      alert("Task create nahi hua. Backend check karo.");
    }
  }

  // =========================
  // DELETE TASK
  // =========================

  async function deleteTask(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/tasks/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to delete task: ${response.status}`
        );
      }

      setTasks((current) =>
        current.filter((task) => task._id !== id)
      );

      setOpenMenuId(null);
    } catch (error) {
      console.error("Failed to delete task:", error);

      alert("Task delete nahi hua. Backend check karo.");
    }
  }

  // =========================
  // MOVE TASK
  // =========================

  async function moveTask(
    id: string,
    status: Status
  ) {
    try {
      const response = await fetch(
        `${API_URL}/tasks/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to update task: ${response.status}`
        );
      }

      const updatedTask = await response.json();

      setTasks((current) =>
        current.map((task) =>
          task._id === id
            ? updatedTask
            : task
        )
      );
    } catch (error) {
      console.error("Failed to move task:", error);

      alert("Task status update nahi hua.");
    }
  }

  // =========================
  // OPEN MODAL
  // =========================

  function openAddTask(status: Status = "To Do") {
    setNewStatus(status);
    setShowModal(true);
  }

  // =========================
  // UI
  // =========================

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717]">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}

        <aside className="hidden w-[220px] shrink-0 border-r border-[#e8e8e8] bg-white md:block">

          {/* PROFILE */}

          <div className="border-b border-[#e8e8e8] px-5 py-5">
            <div className="flex items-center gap-3">

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-xs font-bold text-white">
                D
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Dexter
                </p>

                <p className="text-xs text-gray-400">
                  Workspace
                </p>
              </div>

            </div>
          </div>

          {/* NAVIGATION */}

          <div className="px-3 py-5">

            <p className="mb-2 px-2 text-xs font-medium text-gray-400">
              Workspace
            </p>

            <button className="mb-1 flex w-full items-center gap-3 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium">
              ▦
              Tasks
            </button>

            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100">
              ▣
              Projects
            </button>

          </div>

          {/* BOTTOM */}

          <div className="px-3">

            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100">
              ☾
              Theme
            </button>

            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100">
              ■
              Color
            </button>

            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100">
              ⚙
              Settings
            </button>

          </div>

        </aside>

        {/* MAIN */}

        <section className="min-w-0 flex-1">

          {/* HEADER */}

          <header className="flex min-h-[72px] items-center justify-between border-b border-[#e8e8e8] bg-white px-5 md:px-7">

            <div className="flex items-center gap-3">

              <button className="rounded-lg border border-gray-200 px-3 py-2 md:hidden">
                ☰
              </button>

              <h1 className="text-lg font-semibold">
                Tasks
              </h1>

            </div>

            <div className="flex items-center gap-2">

              {/* SEARCH */}

              <div className="hidden sm:block">

                <input
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search tasks..."
                  className="w-[200px] rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400"
                />

              </div>

              {/* FILTER */}

              <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm">
                Filter
              </button>

              {/* ADD */}

              <button
                onClick={() => openAddTask("To Do")}
                className="rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white hover:bg-black"
              >
                + Add Task
              </button>

            </div>

          </header>

          {/* ERROR */}

          {error && (
            <div className="mx-5 mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 md:mx-7">
              {error}
            </div>
          )}

          {/* MOBILE SEARCH */}

          <div className="px-5 pt-4 sm:hidden">

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search tasks..."
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none"
            />

          </div>

          {/* BOARD */}

          <div className="overflow-x-auto p-5 md:p-7">

            {loading ? (

              <div className="flex min-h-[300px] items-center justify-center text-sm text-gray-400">
                Loading tasks...
              </div>

            ) : (

              <div className="flex min-w-[1050px] gap-4">

                {columns.map((column) => {

                  const columnTasks =
                    filteredTasks.filter(
                      (task) =>
                        task.status === column
                    );

                  return (

                    <div
                      key={column}
                      className="w-[250px] shrink-0"
                    >

                      {/* COLUMN HEADER */}

                      <div className="mb-3 flex items-center justify-between">

                        <div className="flex items-center gap-2">

                          <h2 className="text-sm font-semibold">
                            {column}
                          </h2>

                          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                            {columnTasks.length}
                          </span>

                        </div>

                        <button
                          onClick={() =>
                            openAddTask(column)
                          }
                          className="text-lg text-gray-400 hover:text-black"
                        >
                          +
                        </button>

                      </div>

                      {/* TASKS */}

                      <div className="space-y-3">

                        {columnTasks.map((task) => (

                          <article
                            key={task._id}
                            className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                          >

                            {/* TITLE + MENU */}

                            <div className="mb-4 flex items-start justify-between gap-2">

                              <h3 className="text-sm font-medium leading-5">
                                {task.title}
                              </h3>

                              <div className="relative">

                                <button
                                  onClick={() =>
                                    setOpenMenuId(
                                      openMenuId === task._id
                                        ? null
                                        : task._id
                                    )
                                  }
                                  className="rounded-md px-2 py-1 text-gray-400 hover:bg-gray-100 hover:text-black"
                                  title="Task options"
                                >
                                  ⋯
                                </button>

                                {/* MENU */}

                                {openMenuId === task._id && (

                                  <div className="absolute right-0 top-8 z-20 w-28 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">

                                    <button
                                      onClick={() =>
                                        deleteTask(task._id)
                                      }
                                      className="w-full rounded-md px-3 py-2 text-left text-xs text-red-500 hover:bg-red-50"
                                    >
                                      Delete
                                    </button>

                                  </div>

                                )}

                              </div>

                            </div>

                            {/* DESCRIPTION */}

                            {task.description && (

                              <p className="mb-3 text-xs leading-5 text-gray-500">
                                {task.description}
                              </p>

                            )}

                            {/* MEMBER */}

                            {task.member && (

                              <div className="mb-3 flex items-center gap-2">

                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-[9px] font-bold text-white">
                                  {task.member
                                    .charAt(0)
                                    .toUpperCase()}
                                </div>

                                <span className="text-xs text-gray-500">
                                  {task.member}
                                </span>

                              </div>

                            )}

                            {/* PRIORITY */}

                            <div className="mb-3">

                              <span
                                className={`rounded-md px-2 py-1 text-[10px] ${
                                  task.priority === "High"
                                    ? "bg-red-50 text-red-500"
                                    : task.priority === "Medium"
                                    ? "bg-yellow-50 text-yellow-600"
                                    : "bg-green-50 text-green-600"
                                }`}
                              >
                                {task.priority} Priority
                              </span>

                            </div>

                            {/* DATE */}

                            {task.dueDate && (

                              <div className="mb-3">

                                <span className="rounded-md bg-gray-100 px-2 py-1 text-[10px] text-gray-500">
                                  ◷ {task.dueDate}
                                </span>

                              </div>

                            )}

                            {/* STATUS */}

                            <select
                              value={task.status}
                              onChange={(e) =>
                                moveTask(
                                  task._id,
                                  e.target.value as Status
                                )
                              }
                              className="w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs outline-none focus:border-gray-400"
                            >

                              {columns.map(
                                (status) => (

                                  <option
                                    key={status}
                                    value={status}
                                  >
                                    Move to {status}
                                  </option>

                                )
                              )}

                            </select>

                          </article>

                        ))}

                        {/* EMPTY */}

                        {columnTasks.length === 0 && (

                          <div className="rounded-xl border border-dashed border-gray-200 bg-white p-8 text-center text-xs text-gray-400">
                            No tasks
                          </div>

                        )}

                        {/* ADD */}

                        <button
                          onClick={() =>
                            openAddTask(column)
                          }
                          className="w-full rounded-lg py-2 text-xs text-gray-400 hover:bg-gray-100"
                        >
                          + Add Task
                        </button>

                      </div>

                    </div>

                  );
                })}

              </div>

            )}

          </div>

        </section>

      </div>

      {/* ADD TASK MODAL */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            {/* MODAL HEADER */}

            <div className="mb-6 flex items-center justify-between">

              <div>

                <h2 className="text-lg font-semibold">
                  Add Task
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Create a new task.
                </p>

              </div>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-full px-2 py-1 text-gray-400 hover:bg-gray-100"
              >
                ✕
              </button>

            </div>

            {/* TITLE */}

            <label className="mb-2 block text-sm font-medium">
              Task title
            </label>

            <input
              autoFocus
              value={newTitle}
              onChange={(e) =>
                setNewTitle(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTask();
                }
              }}
              placeholder="Enter task title"
              className="mb-4 w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
            />

            {/* DESCRIPTION */}

            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              value={newDescription}
              onChange={(e) =>
                setNewDescription(e.target.value)
              }
              placeholder="Enter description"
              rows={3}
              className="mb-4 w-full resize-none rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-gray-400"
            />

            {/* STATUS */}

            <label className="mb-2 block text-sm font-medium">
              Status
            </label>

            <select
              value={newStatus}
              onChange={(e) =>
                setNewStatus(
                  e.target.value as Status
                )
              }
              className="mb-4 w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none"
            >

              {columns.map((status) => (

                <option
                  key={status}
                  value={status}
                >
                  {status}
                </option>

              ))}

            </select>

            {/* PRIORITY */}

            <label className="mb-2 block text-sm font-medium">
              Priority
            </label>

            <select
              value={newPriority}
              onChange={(e) =>
                setNewPriority(
                  e.target.value as Priority
                )
              }
              className="mb-6 w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none"
            >

              <option value="Low">
                Low
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="High">
                High
              </option>

            </select>

            {/* ACTIONS */}

            <div className="flex justify-end gap-2">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                onClick={addTask}
                disabled={!newTitle.trim()}
                className="rounded-lg bg-[#171717] px-5 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Task
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}