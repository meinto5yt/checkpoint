          // Task Management System
          let tasks = JSON.parse(localStorage.getItem('tasks')) || [
            {
              id: 1,
              title: "Client meeting preparation",
              category: "work",
              dueDate: getTodayDate(),
              completed: false,
              important: true,
              section: "day"
            },
            {
              id: 2,
              title: "Front End Campus",
              category: "work",
              dueDate: getTodayDate(),
              completed: false,
              important: false,
              section: "day"
            },
            {
              id: 3,
              title: "Design new landing page",
              category: "work",
              dueDate: "2024-10-08",
              completed: false,
              important: true,
              section: "important"
            },
            {
              id: 4,
              title: "Fix critical bug in production",
              category: "work",
              dueDate: "2024-10-06",
              completed: false,
              important: true,
              section: "important"
            },
            {
              id: 5,
              title: "Buy groceries",
              category: "personal",
              dueDate: "2024-10-06",
              completed: false,
              important: true,
              section: "important"
            },
            {
              id: 6,
              title: "Plan weekend trip",
              category: "personal",
              dueDate: "2024-10-10",
              completed: false,
              important: true,
              section: "important"
            },
            {
              id: 7,
              title: "Review pull requests",
              category: "work",
              dueDate: "2024-10-08",
              completed: false,
              important: false,
              section: "planned"
            },
            {
              id: 8,
              title: "Update documentation",
              category: "work",
              dueDate: "2024-10-12",
              completed: false,
              important: false,
              section: "planned"
            },
            {
              id: 9,
              title: "Schedule dentist appointment",
              category: "personal",
              dueDate: "2024-10-09",
              completed: false,
              important: false,
              section: "planned"
            },
            {
              id: 10,
              title: "Setup CI/CD pipeline",
              category: "work",
              dueDate: "2024-10-05",
              completed: false,
              important: false,
              section: "all-tasks"
            },
            {
              id: 11,
              title: "Read monthly reports",
              category: "work",
              dueDate: "2024-10-06",
              completed: false,
              important: false,
              section: "all-tasks"
            }
          ];
    
          let currentSection = 'day';
          let nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    
          // Initialize the app
          function initApp() {
            updateCurrentDate();
            renderAllSections();
            setupEventListeners();
          }
    
          // Update current date
          function updateCurrentDate() {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
          }
    
          // Get today's date in YYYY-MM-DD format
          function getTodayDate() {
            return new Date().toISOString().split('T')[0];
          }
    
          // Format date for display
          function formatDate(dateString) {
            if (!dateString) return '';
            const date = new Date(dateString);
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
    
            if (date.toDateString() === today.toDateString()) {
              return 'Today';
            } else if (date.toDateString() === tomorrow.toDateString()) {
              return 'Tomorrow';
            } else {
              const options = { month: 'short', day: 'numeric' };
              return date.toLocaleDateString('en-US', options);
            }
          }
    
          // Setup event listeners
          function setupEventListeners() {
            // Sidebar navigation
            const navItems = document.querySelectorAll(".nav-item");
            const sections = document.querySelectorAll(".section");
    
            navItems.forEach((item) => {
              item.addEventListener("click", () => {
                navItems.forEach((i) => i.classList.remove("active"));
                item.classList.add("active");
    
                const sectionId = item.getAttribute("data-section");
                sections.forEach((sec) => {
                  sec.classList.remove("active");
                  if (sec.id === sectionId) sec.classList.add("active");
                });
              });
            });
    
            // Add task buttons
            const openModalBtns = document.querySelectorAll(".add-task-btn");
            openModalBtns.forEach((btn) => {
              btn.addEventListener("click", (e) => {
                currentSection = e.target.getAttribute('data-section');
                modalOverlay.classList.add("active");
              });
            });
    
            // Modal functionality
            const modalOverlay = document.getElementById("modalOverlay");
            const cancelBtn = document.getElementById("cancelBtn");
            const addTaskBtn = document.getElementById("addTaskBtn");
            const priorityBtns = document.querySelectorAll(".priority-btn");
            const taskTags = document.getElementById("taskTags");
            const tagsContainer = document.getElementById("tagsContainer");
    
            cancelBtn.addEventListener("click", () => {
              modalOverlay.classList.remove("active");
              resetModal();
            });
    
            modalOverlay.addEventListener("click", (e) => {
              if (e.target === modalOverlay) {
                modalOverlay.classList.remove("active");
                resetModal();
              }
            });
    
            // Priority selection
            priorityBtns.forEach((btn) => {
              btn.addEventListener("click", () => {
                priorityBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
              });
            });
    
            // Tag functionality
            let tags = [];
    
            taskTags.addEventListener("keydown", (e) => {
              if (e.key === "Enter" && taskTags.value.trim() !== "") {
                if (tags.length < 6) {
                  const tagText = taskTags.value.trim();
                  if (!tags.includes(tagText)) {
                    tags.push(tagText);
                    renderTags();
                  }
                  taskTags.value = "";
                }
                e.preventDefault();
              }
            });
    
            function renderTags() {
              tagsContainer.innerHTML = "";
              tags.forEach((tag, index) => {
                const tagElement = document.createElement("div");
                tagElement.className = "tag";
                tagElement.innerHTML = `
                  ${tag}
                  <span class="tag-remove" data-index="${index}">×</span>
                `;
                tagsContainer.appendChild(tagElement);
              });
    
              document.querySelectorAll(".tag-remove").forEach((btn) => {
                btn.addEventListener("click", (e) => {
                  const index = parseInt(e.target.getAttribute("data-index"));
                  tags.splice(index, 1);
                  renderTags();
                });
              });
            }
    
            // Add task functionality
            addTaskBtn.addEventListener("click", addNewTask);
    
            // Filter tabs
            const filterTabs = document.querySelectorAll(".filter-tab");
            filterTabs.forEach((tab) => {
              tab.addEventListener("click", () => {
                filterTabs.forEach((t) => t.classList.remove("active"));
                tab.classList.add("active");
                const filter = tab.getAttribute("data-filter");
                renderAllTasks(filter);
              });
            });
    
            // Keyboard shortcuts
            document.getElementById("taskTitle").addEventListener("keydown", (e) => {
              if (e.key === "Enter") {
                if (e.shiftKey) {
                  addNewTask();
                  document.getElementById("taskTitle").focus();
                } else {
                  addNewTask();
                }
                e.preventDefault();
              }
            });
          }
    
          // Reset modal form
          function resetModal() {
            document.getElementById("taskTitle").value = "";
            document.getElementById("taskDescription").value = "";
            document.getElementById("dueDate").value = "";
            document.getElementById("taskCategory").value = "work";
            tags = [];
            document.getElementById("tagsContainer").innerHTML = "";
            
            // Reset priority to high
            const priorityBtns = document.querySelectorAll(".priority-btn");
            priorityBtns.forEach((b) => b.classList.remove("active"));
            document.querySelector('.priority-btn[data-priority="high"]').classList.add("active");
          }
    
          // Add new task
          function addNewTask() {
            const title = document.getElementById("taskTitle").value;
            const description = document.getElementById("taskDescription").value;
            const dueDate = document.getElementById("dueDate").value;
            const category = document.getElementById("taskCategory").value;
            const priority = document.querySelector(".priority-btn.active").getAttribute("data-priority");
    
            if (!title.trim()) {
              alert("Please enter a task title");
              return;
            }
    
            const newTask = {
              id: nextId++,
              title: title.trim(),
              description: description.trim(),
              category: category,
              dueDate: dueDate,
              priority: priority,
              tags: [...tags],
              completed: false,
              important: false,
              section: currentSection,
              createdAt: new Date().toISOString()
            };
    
            // Set important if in important section
            if (currentSection === 'important') {
              newTask.important = true;
            }
    
            tasks.push(newTask);
            saveTasks();
            renderAllSections();
            
            modalOverlay.classList.remove("active");
            resetModal();
          }
    
          // Save tasks to localStorage
          function saveTasks() {
            localStorage.setItem('tasks', JSON.stringify(tasks));
          }
    
          // Toggle task completion
          function toggleTaskCompletion(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
              task.completed = !task.completed;
              saveTasks();
              renderAllSections();
            }
          }
    
          // Toggle task importance
          function toggleTaskImportance(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
              task.important = !task.important;
              saveTasks();
              renderAllSections();
            }
          }
    
          // Render all sections
          function renderAllSections() {
            renderMyDay();
            renderImportant();
            renderPlanned();
            renderAllTasks('all');
            updateProgressBars();
          }
    
          // Render My Day section
          function renderMyDay() {
            const container = document.getElementById('day-tasks-container');
            const todayTasks = tasks.filter(task => 
              task.section === 'day' || 
              (task.dueDate && task.dueDate === getTodayDate())
            );
    
            if (todayTasks.length === 0) {
              container.innerHTML = '<div class="empty-state"><p>No tasks for today</p></div>';
              return;
            }
    
            container.innerHTML = todayTasks.map(task => `
              <div class="task" data-task-id="${task.id}">
                <input type="checkbox" ${task.completed ? 'checked' : ''} />
                <div class="task-info">
                  <p class="task-title ${task.completed ? 'completed-task' : ''}">${task.title}</p>
                  <p class="task-meta">
                    ${task.category === 'work' ? 'Work' : 'Personal'} • 
                    <span class="${formatDate(task.dueDate) === 'Today' ? 'today-text' : 'date'}">
                      ${formatDate(task.dueDate)}
                    </span>
                  </p>
                </div>
                <span class="star">${task.important ? '⭐' : '☆'}</span>
              </div>
            `).join('');
    
            // Add event listeners
            container.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
              checkbox.addEventListener('change', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskCompletion(taskId);
              });
            });
    
            container.querySelectorAll('.star').forEach(star => {
              star.addEventListener('click', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskImportance(taskId);
              });
            });
          }
    
          // Render Important section
          function renderImportant() {
            const container = document.getElementById('important-tasks-container');
            const importantTasks = tasks.filter(task => task.important);
            
            document.getElementById('important-count').textContent = `${importantTasks.length} tasks starred`;
    
            if (importantTasks.length === 0) {
              container.innerHTML = '<div class="empty-state"><p>No important tasks</p></div>';
              return;
            }
    
            container.innerHTML = importantTasks.map(task => `
              <div class="task" data-task-id="${task.id}">
                <input type="checkbox" ${task.completed ? 'checked' : ''} />
                <div class="task-info">
                  <p class="task-title ${task.completed ? 'completed-task' : ''}">${task.title}</p>
                  <p class="task-meta">
                    ${task.category === 'work' ? 'Work' : 'Personal'} • 
                    <span class="${formatDate(task.dueDate) === 'Today' ? 'today-text' : 'date'}">
                      ${formatDate(task.dueDate)}
                    </span>
                  </p>
                </div>
                <span class="star">${task.important ? '⭐' : '☆'}</span>
              </div>
            `).join('');
    
            // Add event listeners
            container.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
              checkbox.addEventListener('change', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskCompletion(taskId);
              });
            });
    
            container.querySelectorAll('.star').forEach(star => {
              star.addEventListener('click', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskImportance(taskId);
              });
            });
          }
    
          // Render Planned section
          function renderPlanned() {
            const container = document.getElementById('planned-tasks-container');
            const plannedTasks = tasks.filter(task => task.dueDate && task.dueDate !== getTodayDate());
            
            document.getElementById('planned-count').textContent = `${plannedTasks.length} tasks scheduled`;
    
            if (plannedTasks.length === 0) {
              container.innerHTML = '<div class="empty-state"><p>No planned tasks</p></div>';
              return;
            }
    
            // Group tasks by date
            const tasksByDate = {};
            plannedTasks.forEach(task => {
              const dateKey = task.dueDate;
              if (!tasksByDate[dateKey]) {
                tasksByDate[dateKey] = [];
              }
              tasksByDate[dateKey].push(task);
            });
    
            // Sort dates
            const sortedDates = Object.keys(tasksByDate).sort();
    
            container.innerHTML = sortedDates.map(date => {
              const dateTasks = tasksByDate[date];
              const today = new Date();
              const taskDate = new Date(date);
              const isOverdue = taskDate < today && taskDate.toDateString() !== today.toDateString();
              const isToday = taskDate.toDateString() === today.toDateString();
              const isTomorrow = new Date(today.setDate(today.getDate() + 1)).toDateString() === taskDate.toDateString();
    
              let groupTitle = formatDate(date);
              if (isOverdue) groupTitle = 'Overdue';
              if (isToday) groupTitle = 'Today';
              if (isTomorrow) groupTitle = 'Tomorrow';
    
              return `
                <div class="task-group">
                  <h3 class="group-title ${isOverdue ? 'overdue' : ''} ${isToday ? 'today' : ''}">
                    ${groupTitle} <span>${dateTasks.length}</span>
                  </h3>
                  ${dateTasks.map(task => `
                    <div class="task" data-task-id="${task.id}">
                      <input type="checkbox" ${task.completed ? 'checked' : ''} />
                      <div class="task-info">
                        <p class="task-title ${task.completed ? 'completed-task' : ''}">${task.title}</p>
                        <p class="task-meta">
                          ${task.category === 'work' ? 'Work' : 'Personal'} • 
                          <span class="${formatDate(task.dueDate) === 'Today' ? 'today-text' : 'date'}">
                            ${formatDate(task.dueDate)}
                          </span>
                        </p>
                      </div>
                      <span class="star">${task.important ? '⭐' : '☆'}</span>
                    </div>
                  `).join('')}
                </div>
              `;
            }).join('');
    
            // Add event listeners
            container.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
              checkbox.addEventListener('change', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskCompletion(taskId);
              });
            });
    
            container.querySelectorAll('.star').forEach(star => {
              star.addEventListener('click', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskImportance(taskId);
              });
            });
          }
    
          // Render All Tasks section
          function renderAllTasks(filter = 'all') {
            const container = document.getElementById('all-tasks-container');
            let filteredTasks = tasks;
    
            if (filter === 'work') {
              filteredTasks = tasks.filter(task => task.category === 'work');
            } else if (filter === 'personal') {
              filteredTasks = tasks.filter(task => task.category === 'personal');
            }
    
            document.getElementById('all-tasks-count').textContent = 
              `${filteredTasks.length} total • ${filteredTasks.filter(t => t.completed).length} completed`;
    
            if (filteredTasks.length === 0) {
              container.innerHTML = '<div class="empty-state"><p>No tasks found</p></div>';
              return;
            }
    
            // Group by category
            const workTasks = filteredTasks.filter(task => task.category === 'work');
            const personalTasks = filteredTasks.filter(task => task.category === 'personal');
    
            let html = '';
    
            if (workTasks.length > 0) {
              html += `<h3 class="category-title">Work</h3>`;
              html += workTasks.map(task => `
                <div class="task" data-task-id="${task.id}">
                  <input type="checkbox" ${task.completed ? 'checked' : ''} />
                  <div class="task-info">
                    <p class="task-title ${task.completed ? 'completed-task' : ''}">${task.title}</p>
                    <p class="task-meta">
                      Work • 
                      <span class="${formatDate(task.dueDate) === 'Today' ? 'today-text' : 'date'}">
                        ${formatDate(task.dueDate)}
                      </span>
                    </p>
                  </div>
                  <span class="star">${task.important ? '⭐' : '☆'}</span>
                </div>
              `).join('');
            }
    
            if (personalTasks.length > 0) {
              html += `<h3 class="category-title">Personal</h3>`;
              html += personalTasks.map(task => `
                <div class="task" data-task-id="${task.id}">
                  <input type="checkbox" ${task.completed ? 'checked' : ''} />
                  <div class="task-info">
                    <p class="task-title ${task.completed ? 'completed-task' : ''}">${task.title}</p>
                    <p class="task-meta">
                      Personal • 
                      <span class="${formatDate(task.dueDate) === 'Today' ? 'today-text' : 'date'}">
                        ${formatDate(task.dueDate)}
                      </span>
                    </p>
                  </div>
                  <span class="star">${task.important ? '⭐' : '☆'}</span>
                </div>
              `).join('');
            }
    
            container.innerHTML = html;
    
            // Add event listeners
            container.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
              checkbox.addEventListener('change', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskCompletion(taskId);
              });
            });
    
            container.querySelectorAll('.star').forEach(star => {
              star.addEventListener('click', function() {
                const taskId = parseInt(this.closest('.task').getAttribute('data-task-id'));
                toggleTaskImportance(taskId);
              });
            });
          }
    
          // Update progress bars
          function updateProgressBars() {
            // My Day progress
            const todayTasks = tasks.filter(task => 
              task.section === 'day' || 
              (task.dueDate && task.dueDate === getTodayDate())
            );
            const completedToday = todayTasks.filter(task => task.completed).length;
            const dayProgress = todayTasks.length > 0 ? (completedToday / todayTasks.length) * 100 : 0;
            document.getElementById('day-progress').style.width = `${dayProgress}%`;
            document.getElementById('day-progress-text').textContent = 
              `${completedToday} of ${todayTasks.length} completed`;
    
            // Important progress
            const importantTasks = tasks.filter(task => task.important);
            const completedImportant = importantTasks.filter(task => task.completed).length;
            const importantProgress = importantTasks.length > 0 ? (completedImportant / importantTasks.length) * 100 : 0;
            document.getElementById('important-progress').style.width = `${importantProgress}%`;
            document.getElementById('important-progress-text').textContent = 
              `${completedImportant} of ${importantTasks.length} completed`;
    
            // All tasks progress
            const completedAll = tasks.filter(task => task.completed).length;
            const allProgress = tasks.length > 0 ? (completedAll / tasks.length) * 100 : 0;
            document.getElementById('all-progress').style.width = `${allProgress}%`;
            document.getElementById('all-progress-text').textContent = 
              `${completedAll} of ${tasks.length} completed`;
          }
    
          // Initialize the app
          initApp();