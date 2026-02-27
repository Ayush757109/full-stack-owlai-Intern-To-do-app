// ─── Task Card Component ──────────────────────────────────────────────────────
const TaskCard = {
  render: (task) => {
    const card = document.createElement('div');
    card.className = `task-card priority-${task.priority}`;
    card.dataset.id = task._id;

    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';
    const dueDateText = task.dueDate
      ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : null;

    const tagsHtml = (task.tags || [])
      .slice(0, 3)
      .map((tag) => `<span class="task-tag">#${tag}</span>`)
      .join('');

    card.innerHTML = `
      <div class="task-card-header">
        <span class="task-title ${task.status === 'completed' ? 'done' : ''}">${escapeHtml(task.title)}</span>
        <div class="task-actions">
          <button class="task-action-btn edit" onclick="editTask('${task._id}')" title="Edit">✏️</button>
          <button class="task-action-btn delete" onclick="deleteTask('${task._id}', '${escapeHtml(task.title)}')" title="Delete">🗑</button>
        </div>
      </div>
      ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
      <div class="task-meta">
        <span class="badge badge-priority-${task.priority}">${task.priority}</span>
        ${dueDateText ? `<span class="task-due ${isOverdue ? 'overdue' : ''}">📅 ${dueDateText}${isOverdue ? ' · Overdue' : ''}</span>` : ''}
        ${tagsHtml}
      </div>
      <div class="task-footer">
        <select class="status-select" onchange="updateTaskStatus('${task._id}', this.value)" onclick="event.stopPropagation()">
          <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>⏳ Pending</option>
          <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>🔄 In Progress</option>
          <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>✅ Completed</option>
        </select>
      </div>
    `;
    return card;
  },
};

const escapeHtml = (str) => {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML;
};

// ─── Task Actions ─────────────────────────────────────────────────────────────
const editTask = async (id) => {
  try {
    const res = await API.getTask(id);
    openModal(res.data);
  } catch (err) {
    Toast.error('Failed to load task: ' + err.message);
  }
};

const deleteTask = (id, title) => {
  showConfirm(
    'Delete Task?',
    `"${title}" will be permanently deleted.`,
    async () => {
      try {
        await API.deleteTask(id);
        Toast.success('Task deleted.');
        await loadTasks();
        await loadStats();
      } catch (err) {
        Toast.error('Failed to delete: ' + err.message);
      }
    }
  );
};

const updateTaskStatus = async (id, status) => {
  try {
    await API.updateStatus(id, status);
    Toast.success(`Status updated to "${status}"`);
    await loadTasks();
    await loadStats();
  } catch (err) {
    Toast.error('Failed to update status: ' + err.message);
  }
};

const clearCompleted = () => {
  showConfirm(
    'Clear Completed Tasks?',
    'All completed tasks will be permanently deleted.',
    async () => {
      try {
        const res = await API.clearCompleted();
        Toast.success(res.message);
        await loadTasks();
        await loadStats();
      } catch (err) {
        Toast.error('Failed: ' + err.message);
      }
    }
  );
};
