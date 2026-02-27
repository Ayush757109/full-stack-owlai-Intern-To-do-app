// ─── Main App ─────────────────────────────────────────────────────────────────
let searchTimeout = null;

// ─── Load & Render Tasks ──────────────────────────────────────────────────────
const loadTasks = async () => {
  const params = {
    status: document.getElementById('filterStatus').value,
    priority: document.getElementById('filterPriority').value,
    search: document.getElementById('searchInput').value.trim(),
    sortBy: document.getElementById('sortBy').value,
    order: document.getElementById('sortBy').value === 'title' ? 'asc' : 'desc',
    limit: 100,
  };

  try {
    const res = await API.getTasks(params);
    renderTasks(res.data || []);
  } catch (err) {
    Toast.error('Failed to load tasks: ' + err.message);
    renderTasks([]);
  }
};

const renderTasks = (tasks) => {
  const columns = {
    pending: { list: 'list-pending', count: 'count-pending', empty: 'empty-pending' },
    'in-progress': { list: 'list-progress', count: 'count-progress', empty: 'empty-progress' },
    completed: { list: 'list-completed', count: 'count-completed', empty: 'empty-completed' },
  };

  // Clear lists
  Object.values(columns).forEach(({ list, empty }) => {
    const el = document.getElementById(list);
    el.innerHTML = '';
    el.appendChild(document.getElementById(empty));
  });

  const counts = { pending: 0, 'in-progress': 0, completed: 0 };

  tasks.forEach((task) => {
    const col = columns[task.status];
    if (!col) return;
    counts[task.status]++;
    const list = document.getElementById(col.list);
    const empty = document.getElementById(col.empty);
    empty.style.display = 'none';
    list.appendChild(TaskCard.render(task));
  });

  // Update column counts
  document.getElementById('count-pending').textContent = counts['pending'];
  document.getElementById('count-progress').textContent = counts['in-progress'];
  document.getElementById('count-completed').textContent = counts['completed'];
};

// ─── Load Stats ───────────────────────────────────────────────────────────────
const loadStats = async () => {
  try {
    const res = await API.getStats();
    const { total, byStatus } = res.data;
    animateNumber('statTotal', total);
    animateNumber('statPending', byStatus.pending || 0);
    animateNumber('statProgress', byStatus['in-progress'] || 0);
    animateNumber('statCompleted', byStatus.completed || 0);
  } catch (_) {}
};

const animateNumber = (cardId, target) => {
  const el = document.querySelector(`#${cardId} .stat-number`);
  if (!el) return;
  const current = parseInt(el.textContent) || 0;
  if (current === target) return;
  const diff = target - current;
  const steps = 20;
  let step = 0;
  const interval = setInterval(() => {
    step++;
    el.textContent = Math.round(current + (diff * step) / steps);
    if (step >= steps) clearInterval(interval);
  }, 20);
};

// ─── Connection Status ────────────────────────────────────────────────────────
const checkConnection = async () => {
  const dot = document.querySelector('.status-dot');
  const text = document.querySelector('.status-text');
  try {
    await API.health();
    dot.classList.add('online');
    dot.classList.remove('offline');
    text.textContent = 'Connected';
  } catch (_) {
    dot.classList.remove('online');
    dot.classList.add('offline');
    text.textContent = 'Offline — start backend';
  }
};

// ─── Event Listeners ──────────────────────────────────────────────────────────
document.getElementById('searchInput').addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(loadTasks, 350);
});

['filterStatus', 'filterPriority', 'sortBy'].forEach((id) => {
  document.getElementById(id).addEventListener('change', loadTasks);
});

// ─── Init ─────────────────────────────────────────────────────────────────────
const init = async () => {
  await checkConnection();
  await loadStats();
  await loadTasks();
  // Poll connection every 30s
  setInterval(checkConnection, 30000);
};

init();
