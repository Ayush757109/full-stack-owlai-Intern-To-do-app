// ─── Modal Component ──────────────────────────────────────────────────────────
let editingTaskId = null;

const openModal = (task = null) => {
  editingTaskId = task ? task._id : null;
  const overlay = document.getElementById('modalOverlay');
  const title = document.getElementById('modalTitle');
  const submitBtn = document.getElementById('submitBtn');

  // Reset form
  document.getElementById('taskForm').reset();
  document.getElementById('titleCount').textContent = '0/200';
  document.getElementById('descCount').textContent = '0/1000';

  if (task) {
    title.textContent = 'Edit Task';
    submitBtn.textContent = 'Update Task';
    document.getElementById('taskTitle').value = task.title || '';
    document.getElementById('taskDesc').value = task.description || '';
    document.getElementById('taskStatus').value = task.status || 'pending';
    document.getElementById('taskPriority').value = task.priority || 'medium';
    document.getElementById('taskTags').value = (task.tags || []).join(', ');
    if (task.dueDate) {
      document.getElementById('taskDueDate').value = task.dueDate.split('T')[0];
    }
    document.getElementById('titleCount').textContent = `${(task.title || '').length}/200`;
    document.getElementById('descCount').textContent = `${(task.description || '').length}/1000`;
  } else {
    title.textContent = 'Add New Task';
    submitBtn.textContent = 'Create Task';
  }

  overlay.classList.add('open');
  setTimeout(() => document.getElementById('taskTitle').focus(), 100);
};

const closeModal = () => {
  document.getElementById('modalOverlay').classList.remove('open');
  editingTaskId = null;
};

const closeModalOnOverlay = (e) => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
};

// Char counters
document.getElementById('taskTitle').addEventListener('input', (e) => {
  document.getElementById('titleCount').textContent = `${e.target.value.length}/200`;
});
document.getElementById('taskDesc').addEventListener('input', (e) => {
  document.getElementById('descCount').textContent = `${e.target.value.length}/1000`;
});

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    openModal();
  }
});

const submitTask = async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.textContent = editingTaskId ? 'Updating...' : 'Creating...';

  const tagsRaw = document.getElementById('taskTags').value;
  const tags = tagsRaw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const dueDateVal = document.getElementById('taskDueDate').value;

  const payload = {
    title: document.getElementById('taskTitle').value.trim(),
    description: document.getElementById('taskDesc').value.trim(),
    status: document.getElementById('taskStatus').value,
    priority: document.getElementById('taskPriority').value,
    dueDate: dueDateVal || null,
    tags,
  };

  try {
    if (editingTaskId) {
      await API.updateTask(editingTaskId, payload);
      Toast.success('Task updated successfully!');
    } else {
      await API.createTask(payload);
      Toast.success('Task created successfully!');
    }
    closeModal();
    await loadTasks();
    await loadStats();
  } catch (error) {
    Toast.error(error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = editingTaskId ? 'Update Task' : 'Create Task';
  }
};

// ─── Confirm Dialog ───────────────────────────────────────────────────────────
let confirmCallback = null;

const showConfirm = (title, message, onConfirm) => {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  confirmCallback = onConfirm;
  document.getElementById('confirmOverlay').classList.add('open');
};
const cancelConfirm = () => {
  document.getElementById('confirmOverlay').classList.remove('open');
  confirmCallback = null;
};
const executeConfirm = async () => {
  if (confirmCallback) {
    document.getElementById('confirmBtn').textContent = 'Deleting...';
    document.getElementById('confirmBtn').disabled = true;
    await confirmCallback();
    document.getElementById('confirmBtn').textContent = 'Delete';
    document.getElementById('confirmBtn').disabled = false;
  }
  cancelConfirm();
};
