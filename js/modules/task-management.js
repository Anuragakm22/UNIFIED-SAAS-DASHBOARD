/* ================================================================
   TASK MANAGEMENT MODULE - Week 3 Integration (Kanban Board)
   ================================================================ */

const Week3 = {
  // DOM Elements
  dom: {
    form: null,
    titleInput: null,
    descriptionInput: null,
    priorityInput: null,
    dueDateInput: null,
    counters: {},
    columns: {}
  },
  
  initialized: false,
  
  init: function() {
    this.cacheDom();
    if (!this.initialized) {
      this.setupEventListeners();
      this.initialized = true;
    }
  },
  
  cacheDom: function() {
    this.dom.form = document.getElementById('week3-taskForm');
    this.dom.titleInput = document.getElementById('week3-taskTitle');
    this.dom.descriptionInput = document.getElementById('week3-taskDescription');
    this.dom.priorityInput = document.getElementById('week3-priority');
    this.dom.dueDateInput = document.getElementById('week3-dueDate');
    
    this.dom.counters = {
      total: document.getElementById('week3-countTotal'),
      pending: document.getElementById('week3-countPending'),
      inprogress: document.getElementById('week3-countInProgress'),
      completed: document.getElementById('week3-countCompleted')
    };
    
    this.dom.columns = {
      pending: document.querySelector('#week3-pending .week3-task-list'),
      inprogress: document.querySelector('#week3-inprogress .week3-task-list'),
      completed: document.querySelector('#week3-completed .week3-task-list')
    };
  },
  
  setupEventListeners: function() {
    if (this.dom.form) {
      this.dom.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.addTask();
      });
    }
    
    // Event delegation for task buttons
    if (this.dom.columns.pending) {
      this.dom.columns.pending.addEventListener('click', (e) => this.handleTaskAction(e));
    }
    if (this.dom.columns.inprogress) {
      this.dom.columns.inprogress.addEventListener('click', (e) => this.handleTaskAction(e));
    }
    if (this.dom.columns.completed) {
      this.dom.columns.completed.addEventListener('click', (e) => this.handleTaskAction(e));
    }
  },
  
  addTask: function() {
    const title = this.dom.titleInput.value.trim();
    const description = this.dom.descriptionInput.value.trim();
    const priority = this.dom.priorityInput.value;
    const dueDate = this.dom.dueDateInput.value;
    
    if (!title) {
      UIManager.showErrorToast('Task title is required');
      return;
    }
    
    const task = {
      id: Date.now(),
      title,
      description,
      priority,
      dueDate,
      status: 'pending'
    };
    
    appState.week3.tasks.push(task);
    this.createTaskCard(task);
    
    // Reset form
    this.dom.titleInput.value = '';
    this.dom.descriptionInput.value = '';
    this.dom.priorityInput.value = 'Medium';
    this.dom.dueDateInput.value = '';
    
    this.updateCounters();
    DashboardHome.updateStats();
    UIManager.showSuccessToast('Task added!');
  },
  
  createTaskCard: function(task) {
    const card = document.createElement('div');
    card.className = 'week3-task';
    card.setAttribute('data-id', task.id);
    
    const titleEl = document.createElement('p');
    titleEl.textContent = task.title;
    card.appendChild(titleEl);
    
    if (task.description) {
      const descEl = document.createElement('small');
      descEl.className = 'task-description';
      descEl.textContent = task.description;
      card.appendChild(descEl);
    }
    
    const priorityEl = document.createElement('span');
    priorityEl.className = `priority ${task.priority.toLowerCase()}`;
    priorityEl.textContent = task.priority;
    card.appendChild(priorityEl);
    
    const dueEl = document.createElement('small');
    dueEl.className = 'due-date';
    dueEl.textContent = task.dueDate ? `📅 Due: ${task.dueDate}` : '📅 No due date';
    card.appendChild(dueEl);
    
    if (task.status !== 'completed') {
      const moveBtn = document.createElement('button');
      moveBtn.className = 'move-btn';
      moveBtn.setAttribute('data-id', task.id);
      moveBtn.textContent = this.getWorkflowButtonText(task.status);
      card.appendChild(moveBtn);
    }
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.setAttribute('data-id', task.id);
    deleteBtn.textContent = 'Delete';
    card.appendChild(deleteBtn);
    
    const column = this.dom.columns[task.status];
    if (column) {
      column.appendChild(card);
    }
  },
  
  getWorkflowButtonText: function(status) {
    const texts = {
      pending: '→ Start',
      inprogress: '→ Complete'
    };
    return texts[status] || 'Move';
  },
  
  handleTaskAction: function(e) {
    const moveBtn = e.target.closest('.move-btn');
    const deleteBtn = e.target.closest('.delete-btn');
    
    if (moveBtn) {
      e.preventDefault();
      const taskId = parseInt(moveBtn.getAttribute('data-id'));
      if (!isNaN(taskId)) {
        this.moveTask(taskId);
      }
    } else if (deleteBtn) {
      e.preventDefault();
      const taskId = parseInt(deleteBtn.getAttribute('data-id'));
      if (!isNaN(taskId)) {
        this.deleteTask(taskId);
      }
    }
  },
  
  moveTask: function(taskId) {
    const task = arrayUtils.findBy(appState.week3.tasks, 'id', taskId);
    if (!task) return;
    
    // Move to next status (one-way: pending → inprogress → completed)
    const statusFlow = { pending: 'inprogress', inprogress: 'completed' };
    const nextStatus = statusFlow[task.status];
    if (!nextStatus) return; // completed is terminal — no further movement
    task.status = nextStatus;
    
    // Remove from old column and add to new
    const card = document.querySelector(`.week3-task[data-id="${taskId}"]`);
    if (card) {
      card.remove();
    }
    
    this.createTaskCard(task);
    this.updateCounters();
    DashboardHome.updateStats();
  },
  
  deleteTask: function(taskId) {
    const task = arrayUtils.findBy(appState.week3.tasks, 'id', taskId);
    if (!task) return;
    
    UIManager.showConfirm(
      'Are you sure you want to delete this task?',
      () => {
        appState.week3.tasks = arrayUtils.removeBy(appState.week3.tasks, 'id', taskId);
        
        const card = document.querySelector(`.week3-task[data-id="${taskId}"]`);
        if (card) {
          card.remove();
        }
        
        this.updateCounters();
        DashboardHome.updateStats();
        UIManager.showSuccessToast('Task deleted!');
      }
    );
  },
  
  updateCounters: function() {
    const tasks = appState.week3.tasks;
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inprogress = tasks.filter(t => t.status === 'inprogress').length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    
    if (this.dom.counters.total) this.dom.counters.total.textContent = total;
    if (this.dom.counters.pending) this.dom.counters.pending.textContent = pending;
    if (this.dom.counters.inprogress) this.dom.counters.inprogress.textContent = inprogress;
    if (this.dom.counters.completed) this.dom.counters.completed.textContent = completed;
  }
};

// Export for use in router
window.Week3 = Week3;
