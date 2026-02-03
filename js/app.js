// ZenFlow Premium To-Do List Application with Dynamic Background
class ZenFlowTodoApp {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('zenflow-tasks')) || [];
        this.currentFilter = 'all';
        this.editingTaskId = null;
        this.bgElements = [];
        
        // Initialize the application
        this.initialize();
    }
    
    initialize() {
        // Initialize DOM elements
        this.initializeElements();
        
        // Initialize event listeners
        this.initializeEventListeners();
        
        // Set up the premium background
        this.setupPremiumBackground();
        
        // Load saved theme preference
        this.loadThemePreference();
        
        // Set current year in footer
        this.setCurrentYear();
        
        // Render initial tasks with animation
        setTimeout(() => this.renderTasks(), 300);
        
        // Update stats with animation
        setTimeout(() => this.updateStats(), 500);
        
        // Start background animations
        this.startBackgroundAnimations();
        
        // Create initial floating code elements
        this.createFloatingCodeElements();
        
        // Create grid lines
        this.createGridLines();
    }
    
    initializeElements() {
        // Task elements
        this.taskInput = document.getElementById('task-input');
        this.submitTaskBtn = document.getElementById('submit-task');
        this.tasksList = document.getElementById('tasks-list');
        this.emptyState = document.getElementById('empty-state');
        this.emptyStateBtn = document.getElementById('empty-state-btn');
        
        // Stats elements
        this.totalTasksEl = document.getElementById('total-tasks');
        this.pendingTasksEl = document.getElementById('pending-tasks');
        this.completedTasksEl = document.getElementById('completed-tasks');
        this.tasksCountEl = document.getElementById('tasks-count');
        
        // Filter elements
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // Theme toggle
        this.themeToggle = document.getElementById('theme-toggle');
        
        // Modal elements
        this.editModal = document.getElementById('edit-modal');
        this.editTaskInput = document.getElementById('edit-task-input');
        this.closeEditModalBtn = document.getElementById('close-edit-modal');
        this.cancelEditBtn = document.getElementById('cancel-edit');
        this.saveEditBtn = document.getElementById('save-edit');
        
        // Action buttons
        this.addTaskBtn = document.getElementById('add-task-btn');
        this.sortDateBtn = document.getElementById('sort-date');
        this.clearCompletedBtn = document.getElementById('clear-completed');
        this.clearAllBtn = document.getElementById('clear-all');
        
        // Create background elements container
        this.bgContainer = document.createElement('div');
        this.bgContainer.id = 'bg-elements';
        document.body.appendChild(this.bgContainer);
    }
    
    initializeEventListeners() {
        // Add task with enhanced feedback
        this.submitTaskBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        this.emptyStateBtn.addEventListener('click', () => {
            this.taskInput.focus();
            this.animateElement(this.emptyStateBtn, 'pulse');
        });
        this.addTaskBtn.addEventListener('click', () => {
            this.taskInput.focus();
            this.animateElement(this.addTaskBtn, 'bounce');
        });
        
        // Theme toggle with smooth transition
        this.themeToggle.addEventListener('change', () => {
            this.animateElement(this.themeToggle, 'bounce');
            setTimeout(() => this.toggleTheme(), 150);
        });
        
        // Filters with animation
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.animateElement(e.target, 'bounce');
                setTimeout(() => this.setFilter(e.target.dataset.filter), 200);
            });
        });
        
        // Sorting with animation
        this.sortDateBtn.addEventListener('click', () => {
            this.animateElement(this.sortDateBtn, 'rotate');
            setTimeout(() => this.sortByDate(), 300);
        });
        
        // Clear tasks with confirmation animations
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompletedTasks());
        this.clearAllBtn.addEventListener('click', () => this.clearAllTasks());
        
        // Modal with enhanced animations
        this.closeEditModalBtn.addEventListener('click', () => this.closeEditModal());
        this.cancelEditBtn.addEventListener('click', () => this.closeEditModal());
        this.saveEditBtn.addEventListener('click', () => this.saveTaskEdit());
        
        // Close modal when clicking outside
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) this.closeEditModal();
        });
        
        // Input focus effects
        this.taskInput.addEventListener('focus', () => {
            this.taskInput.parentElement.style.transform = 'scale(1.02)';
            this.createInputFocusEffect();
        });
        
        this.taskInput.addEventListener('blur', () => {
            this.taskInput.parentElement.style.transform = 'scale(1)';
        });
    }
    
    setupPremiumBackground() {
        // Create dynamic background elements
        this.createBackgroundElements();
        
        // Start background particle system
        this.initParticles();
        
        // Start floating shapes
        this.startFloatingShapes();
    }
    
    createBackgroundElements() {
        // Remove any existing background elements
        this.bgContainer.innerHTML = '';
        
        // Create terminal-like glow orbs
        for (let i = 0; i < 5; i++) {
            this.createGlowOrb();
        }
    }
    
    createGlowOrb() {
        const orb = document.createElement('div');
        orb.className = 'glow-orb';
        
        const colors = [
            'rgba(99, 102, 241, 0.1)',
            'rgba(245, 158, 11, 0.1)',
            'rgba(16, 185, 129, 0.1)',
            'rgba(236, 72, 153, 0.1)'
        ];
        
        const size = Math.random() * 100 + 50;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        orb.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${x}vw;
            top: ${y}vh;
            filter: blur(40px);
            opacity: 0.3;
            z-index: -1;
            pointer-events: none;
            animation: floatOrb ${Math.random() * 20 + 10}s ease-in-out infinite;
        `;
        
        // Add custom animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatOrb {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.3;
                }
                25% {
                    transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) scale(1.2);
                    opacity: 0.4;
                }
                50% {
                    transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) scale(0.8);
                    opacity: 0.2;
                }
                75% {
                    transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px) scale(1.1);
                    opacity: 0.35;
                }
            }
        `;
        document.head.appendChild(style);
        
        this.bgContainer.appendChild(orb);
        this.bgElements.push(orb);
    }
    
    createGridLines() {
        const grid = document.createElement('div');
        grid.className = 'grid-lines';
        this.bgContainer.appendChild(grid);
    }
    
    createFloatingCodeElements() {
        // Create floating code snippets in background
        const codeSnippets = [
            'const todo = new ZenFlow();',
            'task.complete = true;',
            'app.start();',
            'ZenFlow.init();',
            'task.save();',
            'app.render();',
            '// Premium Tasks',
            'addTask("Code")',
            'task.edit()',
            'updateUI()'
        ];
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createFloatingCode(codeSnippets[Math.floor(Math.random() * codeSnippets.length)]);
            }, i * 1000);
        }
    }
    
    createFloatingCode(text) {
        const code = document.createElement('div');
        code.className = 'floating-code';
        code.textContent = text;
        
        const x = Math.random() * 90 + 5;
        const duration = Math.random() * 15 + 15;
        
        code.style.cssText = `
            left: ${x}vw;
            animation-duration: ${duration}s;
            animation-delay: ${Math.random() * 5}s;
        `;
        
        document.body.appendChild(code);
        
        setTimeout(() => {
            code.remove();
            // Create a new one
            setTimeout(() => {
                this.createFloatingCode(text);
            }, Math.random() * 10000);
        }, duration * 1000);
    }
    
    createInputFocusEffect() {
        // Create ripple effect when input is focused
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            z-index: -1;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        this.taskInput.parentElement.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
    
    initParticles() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particles-canvas';
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            pointer-events: none;
        `;
        this.bgContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Particle array
        this.particles = [];
        const particleCount = Math.min(30, Math.floor(window.innerWidth / 30));
        
        // Create particles
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 0.3 - 0.15,
                speedY: Math.random() * 0.3 - 0.15,
                color: this.getRandomColor(),
                alpha: Math.random() * 0.5 + 0.3
            });
        }
        
        // Animation loop
        this.animateParticles(ctx, canvas);
        
        // Handle resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
    
    animateParticles(ctx, canvas) {
        // Clear canvas with fade effect
        ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color.replace(')', `, ${particle.alpha})`);
            ctx.fill();
            
            // Draw connections to nearby particles
            this.particles.forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.strokeStyle = particle.color.replace(')', `, ${0.1 * (1 - distance/150)})`);
                    ctx.lineWidth = 0.3;
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animateParticles(ctx, canvas));
    }
    
    getRandomColor() {
        const colors = [
            'rgba(99, 102, 241',    // Primary
            'rgba(245, 158, 11',    // Secondary
            'rgba(16, 185, 129',    // Success
            'rgba(236, 72, 153'     // Accent
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    startFloatingShapes() {
        setInterval(() => {
            if (Math.random() > 0.8 && document.querySelectorAll('.floating-shape').length < 3) {
                this.createFloatingShape();
            }
        }, 3000);
    }
    
    createFloatingShape() {
        const shape = document.createElement('div');
        shape.className = 'floating-shape';
        
        const shapes = ['circle', 'square', 'triangle'];
        const type = shapes[Math.floor(Math.random() * shapes.length)];
        const size = Math.random() * 30 + 20;
        const colors = [
            'rgba(99, 102, 241, 0.08)',
            'rgba(245, 158, 11, 0.08)',
            'rgba(16, 185, 129, 0.08)',
            'rgba(236, 72, 153, 0.08)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        shape.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${type === 'circle' ? '50%' : type === 'triangle' ? '0' : '6px'};
            left: ${Math.random() * 100}vw;
            top: 100vh;
            z-index: 0;
            pointer-events: none;
            ${type === 'triangle' ? 'clip-path: polygon(50% 0%, 0% 100%, 100% 100%); background: none; border-left: ${size/2}px solid transparent; border-right: ${size/2}px solid transparent; border-bottom: ${size}px solid ${color};' : ''}
        `;
        
        document.body.appendChild(shape);
        
        const duration = 15000 + Math.random() * 15000;
        
        shape.animate([
            { 
                transform: 'translateY(0) rotate(0deg)',
                opacity: 0 
            },
            { 
                transform: `translateY(-120vh) rotate(${Math.random() * 720 - 360}deg)`,
                opacity: 0.5 
            }
        ], {
            duration: duration,
            easing: 'linear'
        }).onfinish = () => shape.remove();
    }
    
    // Enhanced Task Management
    addTask() {
        const taskText = this.taskInput.value.trim();
        
        if (taskText === '') {
            this.showInputError('Please enter a task');
            this.animateElement(this.taskInput, 'shake');
            this.createErrorEffect(this.taskInput);
            return;
        }
        
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };
        
        // Add to beginning of array for visual effect
        this.tasks.unshift(newTask);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        
        // Clear input and focus
        this.taskInput.value = '';
        this.taskInput.focus();
        
        // Show success animation
        this.showSuccessAnimation();
        
        // Create confetti effect for first task
        if (this.tasks.length === 1) {
            this.createConfetti();
        }
        
        // Create ripple effect
        this.createRippleEffect(this.submitTaskBtn);
    }
    
    createErrorEffect(element) {
        // Create error ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(239, 68, 68, 0.2) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            z-index: -1;
            pointer-events: none;
            animation: errorRipple 0.6s ease-out;
        `;
        
        element.parentElement.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
    
    createRippleEffect(element) {
        const rect = element.getBoundingClientRect();
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            z-index: 1000;
            pointer-events: none;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            animation: successRipple 0.8s ease-out;
        `;
        
        document.body.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 800);
    }
    
    toggleTaskCompletion(taskId) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        
        if (taskIndex !== -1) {
            const wasCompleted = this.tasks[taskIndex].completed;
            this.tasks[taskIndex].completed = !wasCompleted;
            this.tasks[taskIndex].completedAt = this.tasks[taskIndex].completed ? new Date().toISOString() : null;
            
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            
            // Special celebration for completing all tasks
            if (!wasCompleted && this.tasks[taskIndex].completed && this.tasks.every(t => t.completed) && this.tasks.length > 0) {
                setTimeout(() => this.createFireworks(), 300);
            }
            
            // Create completion effect
            this.createCompletionEffect(taskId, !wasCompleted);
        }
    }
    
    createCompletionEffect(taskId, completed) {
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        if (taskElement) {
            // Create particle effect
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    this.createCheckmarkParticle(taskElement, completed);
                }, i * 30);
            }
        }
    }
    
    createCheckmarkParticle(taskElement, completed) {
        const rect = taskElement.getBoundingClientRect();
        const particle = document.createElement('div');
        
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${completed ? 'var(--success-color)' : 'var(--pending-color)'};
            border-radius: 50%;
            left: ${rect.left + 14}px;
            top: ${rect.top + 14}px;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(particle);
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 40;
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1 
            },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0 
            }
        ], {
            duration: 600 + Math.random() * 400,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        }).onfinish = () => particle.remove();
    }
    
    editTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        
        if (task) {
            this.editingTaskId = taskId;
            this.editTaskInput.value = task.text;
            this.editModal.classList.add('active');
            setTimeout(() => this.editTaskInput.focus(), 300);
            
            // Animate modal appearance
            this.animateElement(this.editModal.querySelector('.modal-content'), 'scaleIn');
            
            // Create modal entrance effect
            this.createModalEntranceEffect();
        }
    }
    
    createModalEntranceEffect() {
        const modalContent = this.editModal.querySelector('.modal-content');
        
        // Create shimmer effect
        const shimmer = document.createElement('div');
        shimmer.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            animation: modalShimmer 0.6s ease-out;
        `;
        
        modalContent.appendChild(shimmer);
        
        setTimeout(() => shimmer.remove(), 600);
    }
    
    saveTaskEdit() {
        if (this.editingTaskId === null) return;
        
        const taskIndex = this.tasks.findIndex(task => task.id === this.editingTaskId);
        
        if (taskIndex !== -1) {
            const newText = this.editTaskInput.value.trim();
            
            if (newText === '') {
                this.showInputError('Task cannot be empty', this.editTaskInput);
                this.animateElement(this.editTaskInput, 'shake');
                return;
            }
            
            this.tasks[taskIndex].text = newText;
            this.saveTasks();
            this.renderTasks();
            this.closeEditModal();
            
            // Show success animation
            this.showSuccessAnimation('Task updated successfully!');
        }
    }
    
    deleteTask(taskId) {
        // Enhanced animation for deletion
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        if (taskElement) {
            // Create disintegration effect
            this.createDisintegrationEffect(taskElement);
            
            // Scale down and fade out
            taskElement.style.transform = 'scale(0.8) translateY(-20px)';
            taskElement.style.opacity = '0';
            taskElement.style.filter = 'blur(5px)';
            
            setTimeout(() => {
                this.tasks = this.tasks.filter(task => task.id !== taskId);
                this.saveTasks();
                this.renderTasks();
                this.updateStats();
                
                // Show deletion animation
                this.createDeleteAnimation(taskElement.getBoundingClientRect());
            }, 400);
        }
    }
    
    createDisintegrationEffect(element) {
        const rect = element.getBoundingClientRect();
        
        // Create particle effect
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                z-index: 1000;
                pointer-events: none;
            `;
            
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 60;
            
            particle.animate([
                { 
                    transform: 'translate(0, 0) rotate(0deg)',
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${Math.random() * 360}deg)`,
                    opacity: 0 
                }
            ], {
                duration: 800 + Math.random() * 400,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            }).onfinish = () => particle.remove();
        }
    }
    
    createDeleteAnimation(rect) {
        // Create explosion effect
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                this.createDeleteParticle(rect, i);
            }, i * 30);
        }
    }
    
    createDeleteParticle(rect, index) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: linear-gradient(45deg, var(--danger-color), #f97316);
            border-radius: 50%;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (index / 12) * Math.PI * 2;
        const distance = 40 + Math.random() * 50;
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1 
            },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0 
            }
        ], {
            duration: 600 + Math.random() * 300,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        }).onfinish = () => particle.remove();
    }
    
    clearCompletedTasks() {
        const completedTasks = this.tasks.filter(task => task.completed);
        if (completedTasks.length === 0) {
            this.showNotification('No completed tasks to clear');
            return;
        }
        
        // Create confirmation dialog with style
        if (this.createConfirmationDialog(`Clear ${completedTasks.length} completed task${completedTasks.length > 1 ? 's' : ''}?`)) {
            // Animate removal
            document.querySelectorAll('.task-item.completed').forEach((taskEl, index) => {
                setTimeout(() => {
                    taskEl.style.transform = 'translateX(-100%) rotate(-10deg)';
                    taskEl.style.opacity = '0';
                }, index * 100);
            });
            
            setTimeout(() => {
                this.tasks = this.tasks.filter(task => !task.completed);
                this.saveTasks();
                this.renderTasks();
                this.updateStats();
                
                // Show success notification
                this.showNotification(`${completedTasks.length} task${completedTasks.length > 1 ? 's' : ''} cleared`);
                
                // Create clear effect
                this.createClearEffect();
            }, completedTasks.length * 100 + 500);
        }
    }
    
    createConfirmationDialog(message) {
        return confirm(`🎯 ${message}`);
    }
    
    createClearEffect() {
        // Create sweeping effect
        const sweep = document.createElement('div');
        sweep.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.1), transparent);
            z-index: 100;
            pointer-events: none;
            animation: sweepClear 0.8s ease-out;
        `;
        
        document.body.appendChild(sweep);
        
        setTimeout(() => sweep.remove(), 800);
    }
    
    clearAllTasks() {
        if (this.tasks.length === 0) {
            this.showNotification('No tasks to clear');
            return;
        }
        
        if (this.createConfirmationDialog(`Clear ALL ${this.tasks.length} tasks? This action cannot be undone.`)) {
            // Animate all tasks disappearing
            document.querySelectorAll('.task-item').forEach((taskEl, index) => {
                setTimeout(() => {
                    taskEl.style.transform = `scale(0) rotate(${index % 2 === 0 ? '15' : '-15'}deg)`;
                    taskEl.style.opacity = '0';
                }, index * 50);
            });
            
            setTimeout(() => {
                this.tasks = [];
                this.saveTasks();
                this.renderTasks();
                this.updateStats();
                
                // Show success notification
                this.showNotification('All tasks cleared');
                
                // Create explosion effect
                this.createExplosionEffect();
            }, this.tasks.length * 50 + 300);
        }
    }
    
    createExplosionEffect() {
        // Create multiple explosions
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                this.createSingleExplosion();
            }, i * 200);
        }
    }
    
    createSingleExplosion() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, var(--danger-color), var(--secondary-color));
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                z-index: 1000;
                pointer-events: none;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (i / 20) * Math.PI * 2;
            const distance = 60 + Math.random() * 80;
            
            particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                    opacity: 0 
                }
            ], {
                duration: 1000 + Math.random() * 500,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            }).onfinish = () => particle.remove();
        }
    }
    
    // Enhanced Rendering with Animations
    renderTasks() {
        // Filter tasks based on current filter
        let filteredTasks = this.tasks;
        
        if (this.currentFilter === 'pending') {
            filteredTasks = this.tasks.filter(task => !task.completed);
        } else if (this.currentFilter === 'completed') {
            filteredTasks = this.tasks.filter(task => task.completed);
        }
        
        // Hide empty state if there are tasks
        if (filteredTasks.length > 0) {
            this.emptyState.style.display = 'none';
            
            // Clear existing tasks with fade out
            this.tasksList.style.opacity = '0.7';
            setTimeout(() => {
                // Render tasks with staggered animation
                this.tasksList.innerHTML = filteredTasks.map((task, index) => {
                    const delay = index * 80;
                    return this.createTaskElement(task, delay);
                }).join('');
                
                this.tasksList.style.opacity = '1';
                
                // Add event listeners to dynamically created elements
                setTimeout(() => this.addTaskEventListeners(), 100);
            }, 200);
        } else {
            this.emptyState.style.display = 'flex';
            this.animateElement(this.emptyState, 'fadeIn');
        }
        
        // Update tasks count text with animation
        const taskWord = filteredTasks.length === 1 ? 'task' : 'tasks';
        this.tasksCountEl.textContent = `${filteredTasks.length} ${taskWord}`;
        this.animateElement(this.tasksCountEl, 'pulse');
    }
    
    createTaskElement(task, delay = 0) {
        const date = new Date(task.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
        });
        
        const time = date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        
        const isNew = Date.now() - date.getTime() < 60000; // Task added in last minute
        
        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${isNew ? 'new-task' : ''}" 
                 data-task-id="${task.id}"
                 style="animation-delay: ${delay}ms">
                ${isNew ? '<div class="new-badge">NEW</div>' : ''}
                <div class="checkbox-container">
                    <input type="checkbox" id="task-${task.id}" class="checkbox-input" ${task.completed ? 'checked' : ''}>
                    <label for="task-${task.id}" class="checkbox-custom"></label>
                </div>
                
                <div class="task-content">
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <div class="task-date">Added: ${formattedDate} at ${time}</div>
                </div>
                
                <div class="task-actions">
                    <button class="action-btn edit" title="Edit Task">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" title="Delete Task">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }
    
    addTaskEventListeners() {
        // Checkbox listeners
        document.querySelectorAll('.checkbox-input').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
                this.toggleTaskCompletion(taskId);
                
                // Animate the checkmark
                const checkmark = e.target.nextElementSibling;
                this.animateElement(checkmark, 'bounce');
            });
        });
        
        // Edit button listeners
        document.querySelectorAll('.action-btn.edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
                this.editTask(taskId);
                this.animateElement(btn, 'rotate');
            });
        });
        
        // Delete button listeners
        document.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.taskId);
                this.deleteTask(taskId);
                this.animateElement(btn, 'shake');
            });
        });
        
        // Hover effects
        document.querySelectorAll('.task-item').forEach(task => {
            task.addEventListener('mouseenter', (e) => {
                this.animateElement(e.currentTarget, 'hover');
                this.createTaskHoverEffect(e.currentTarget);
            });
        });
    }
    
    createTaskHoverEffect(taskElement) {
        // Create subtle glow effect on hover
        taskElement.style.boxShadow = 'var(--shadow-lg), 0 0 30px rgba(99, 102, 241, 0.2)';
        
        setTimeout(() => {
            if (!taskElement.matches(':hover')) {
                taskElement.style.boxShadow = '';
            }
        }, 300);
    }
    
    // Filters and Sorting with Animations
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button with animation
        this.filterButtons.forEach(btn => {
            if (btn.classList.contains('active')) {
                this.animateElement(btn, 'scaleOut');
            }
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
                setTimeout(() => this.animateElement(btn, 'scaleIn'), 100);
            }
        });
        
        // Animate filter transition with page flip effect
        this.tasksList.style.transform = 'perspective(1000px) rotateX(10deg)';
        this.tasksList.style.opacity = '0.5';
        
        setTimeout(() => {
            this.renderTasks();
            this.tasksList.style.transform = 'perspective(1000px) rotateX(0deg)';
            this.tasksList.style.opacity = '1';
        }, 300);
    }
    
    sortByDate() {
        this.tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        this.saveTasks();
        
        // Animate sorting with 3D effect
        this.tasksList.style.transform = 'perspective(1000px) rotateY(15deg)';
        this.tasksList.style.opacity = '0.8';
        
        setTimeout(() => {
            this.renderTasks();
            this.tasksList.style.transform = 'perspective(1000px) rotateY(0deg)';
            this.tasksList.style.opacity = '1';
        }, 300);
        
        // Visual feedback for sorting
        this.sortDateBtn.innerHTML = '<i class="fas fa-calendar-check"></i> Sorted!';
        this.animateElement(this.sortDateBtn, 'success');
        
        setTimeout(() => {
            this.sortDateBtn.innerHTML = '<i class="fas fa-calendar"></i> Sort by Date';
        }, 1500);
    }
    
    // Enhanced Stats with Dynamic Updates
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;
        
        // Animate value changes
        this.animateCounter(this.totalTasksEl, total);
        this.animateCounter(this.pendingTasksEl, pending);
        this.animateCounter(this.completedTasksEl, completed);
        
        // Add visual feedback based on progress
        if (total > 0) {
            const completionRate = (completed / total) * 100;
            this.updateProgressIndicators(completionRate);
        }
    }
    
    animateCounter(element, targetValue) {
        const current = parseInt(element.textContent) || 0;
        if (current === targetValue) return;
        
        const duration = 800;
        const range = targetValue - current;
        const increment = range > 0 ? 1 : -1;
        const stepTime = Math.abs(Math.floor(duration / range));
        let currentValue = current;
        
        const timer = setInterval(() => {
            currentValue += increment;
            element.textContent = currentValue;
            
            // Add pulse effect on change
            if (Math.abs(currentValue - current) % 5 === 0) {
                this.animateElement(element, 'pulse');
            }
            
            if (currentValue === targetValue) {
                clearInterval(timer);
                // Final celebration when reaching milestones
                if (targetValue % 10 === 0 && targetValue > 0) {
                    this.animateElement(element, 'celebrate');
                    this.createMilestoneEffect();
                }
            }
        }, stepTime);
    }
    
    createMilestoneEffect() {
        // Create milestone celebration
        const milestone = document.createElement('div');
        milestone.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 3rem;
            font-weight: 800;
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            z-index: 1000;
            pointer-events: none;
            opacity: 0;
            animation: milestoneCelebration 1.5s ease-out;
        `;
        milestone.textContent = '🎉 Milestone!';
        
        document.body.appendChild(milestone);
        
        setTimeout(() => milestone.remove(), 1500);
    }
    
    // Enhanced Theme Management
    loadThemePreference() {
        const savedTheme = localStorage.getItem('zenflow-theme');
        
        // Start with dark mode by default for the premium look
        document.body.classList.add('dark-mode');
        this.themeToggle.checked = true;
        
        // Add transition class after initial load
        setTimeout(() => {
            document.body.classList.add('theme-transition');
        }, 100);
    }
    
    toggleTheme() {
        // Add flip animation
        document.body.style.perspective = '1000px';
        document.body.style.transformStyle = 'preserve-3d';
        
        setTimeout(() => {
            document.body.classList.toggle('dark-mode');
            
            const isDarkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('zenflow-theme', isDarkMode ? 'dark' : 'light');
            
            // Update background elements based on theme
            this.updateBackgroundTheme(isDarkMode);
        }, 300);
    }
    
    updateBackgroundTheme(isDarkMode) {
        // Update particle colors based on theme
        if (this.particles) {
            this.particles.forEach(particle => {
                particle.color = this.getRandomColor();
            });
        }
        
        // Update glow orbs opacity
        document.querySelectorAll('.glow-orb').forEach(orb => {
            orb.style.opacity = isDarkMode ? '0.3' : '0.2';
        });
    }
    
    // Enhanced Utility Methods
    saveTasks() {
        localStorage.setItem('zenflow-tasks', JSON.stringify(this.tasks));
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    closeEditModal() {
        this.editModal.classList.remove('active');
        this.editingTaskId = null;
        this.editTaskInput.value = '';
    }
    
    showInputError(message, inputElement = this.taskInput) {
        // Enhanced visual feedback for empty input
        inputElement.style.borderColor = 'var(--danger-color)';
        inputElement.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.2), var(--shadow-sm) inset';
        inputElement.style.background = 'rgba(239, 68, 68, 0.05)';
        
        // Add temporary placeholder
        const originalPlaceholder = inputElement.placeholder;
        inputElement.placeholder = message;
        
        // Create floating error message
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.textContent = message;
        errorMsg.style.cssText = `
            position: absolute;
            background: var(--danger-color);
            color: white;
            padding: 0.75rem 1.25rem;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 600;
            transform: translateY(-120%);
            opacity: 0;
            animation: slideDown 0.3s ease forwards;
            z-index: 1000;
            box-shadow: var(--shadow-lg);
            border: 1px solid rgba(255, 255, 255, 0.1);
        `;
        
        inputElement.parentElement.appendChild(errorMsg);
        
        // Create error icon
        const errorIcon = document.createElement('div');
        errorIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
        errorIcon.style.cssText = `
            position: absolute;
            right: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--danger-color);
            font-size: 1.2rem;
            animation: pulse 1s infinite;
        `;
        
        inputElement.parentElement.appendChild(errorIcon);
        
        setTimeout(() => {
            inputElement.style.borderColor = '';
            inputElement.style.boxShadow = '';
            inputElement.style.background = '';
            inputElement.placeholder = originalPlaceholder;
            errorMsg.remove();
            errorIcon.remove();
        }, 2000);
    }
    
    showSuccessAnimation(message = 'Task added successfully!') {
        // Create success notification
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        successMsg.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--gradient-primary);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 16px;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            box-shadow: var(--shadow-lg);
            transform: translateX(100%);
            opacity: 0;
            animation: slideInRight 0.5s ease forwards, slideOutRight 0.5s ease 2s forwards;
            z-index: 1000;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        `;
        
        document.body.appendChild(successMsg);
        
        setTimeout(() => {
            successMsg.remove();
        }, 2500);
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(100%);
            background: var(--gradient-primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-weight: 700;
            box-shadow: var(--shadow-lg);
            opacity: 0;
            animation: slideUp 0.5s ease forwards, slideDown 0.5s ease 2s forwards;
            z-index: 1000;
            white-space: nowrap;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2500);
    }
    
    setCurrentYear() {
        document.getElementById('current-year').textContent = new Date().getFullYear();
    }
    
    // Enhanced Animation Methods
    animateElement(element, animationType) {
        // Remove previous animation classes
        const animClasses = ['animate-bounce', 'animate-shake', 'animate-pulse', 'animate-rotate', 
                           'animate-scale-in', 'animate-scale-out', 'animate-fade-in', 
                           'animate-hover', 'animate-success', 'animate-celebrate'];
        element.classList.remove(...animClasses);
        
        // Reset animation
        void element.offsetWidth;
        
        element.classList.add(`animate-${animationType}`);
        
        // Remove animation class after completion
        setTimeout(() => {
            element.classList.remove(`animate-${animationType}`);
        }, 500);
    }
    
    // Special Effects
    createConfetti() {
        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
        
        for (let i = 0; i < 80; i++) {
            setTimeout(() => {
                this.createConfettiPiece(colors);
            }, i * 20);
        }
    }
    
    createConfettiPiece(colors) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            left: ${Math.random() * 100}vw;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            width: ${Math.random() * 12 + 8}px;
            height: ${Math.random() * 12 + 8}px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            animation-delay: ${Math.random() * 2}s;
            transform: rotate(${Math.random() * 360}deg);
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
    
    createFireworks() {
        // Create multiple fireworks
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createFirework();
            }, i * 200);
        }
    }
    
    createFirework() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
        
        for (let i = 0; i < 40; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework-particle';
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                z-index: 9999;
                pointer-events: none;
                box-shadow: 0 0 10px currentColor;
            `;
            
            document.body.appendChild(particle);
            
            // Animate particle
            const angle = (i / 40) * Math.PI * 2;
            const speed = 3 + Math.random() * 2;
            const distance = 80 + Math.random() * 120;
            
            const animation = particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                    opacity: 0 
                }
            ], {
                duration: 1200 + Math.random() * 800,
                easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
            });
            
            animation.onfinish = () => particle.remove();
        }
    }
    
    startBackgroundAnimations() {
        // Update background elements periodically
        setInterval(() => {
            // Update glow orbs
            document.querySelectorAll('.glow-orb').forEach(orb => {
                if (Math.random() > 0.95) {
                    orb.style.animationDuration = `${Math.random() * 20 + 10}s`;
                }
            });
            
            // Occasionally add new elements
            if (Math.random() > 0.98) {
                this.createGlowOrb();
            }
        }, 5000);
    }
    
    updateProgressIndicators(rate) {
        // Update stats cards based on completion rate
        const statCards = document.querySelectorAll('.stat-card');
        
        statCards.forEach(card => {
            if (rate === 100) {
                card.style.boxShadow = 'var(--shadow-lg), 0 0 40px rgba(16, 185, 129, 0.5)';
                card.style.borderTop = '2px solid rgba(16, 185, 129, 0.5)';
            } else if (rate > 75) {
                card.style.boxShadow = 'var(--shadow-lg), 0 0 30px rgba(245, 158, 11, 0.5)';
                card.style.borderTop = '2px solid rgba(245, 158, 11, 0.5)';
            } else {
                card.style.boxShadow = '';
                card.style.borderTop = '';
            }
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new ZenFlowTodoApp();
    
    // Add custom CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes slideUp {
            from { transform: translateX(-50%) translateY(100%); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        
        @keyframes slideDown {
            from { transform: translateX(-50%) translateY(0); opacity: 1; }
            to { transform: translateX(-50%) translateY(100%); opacity: 0; }
        }
        
        .animate-bounce {
            animation: bounce 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .animate-shake {
            animation: shake 0.5s ease;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        .animate-pulse {
            animation: pulse 0.3s ease;
        }
        
        .animate-rotate {
            animation: rotate 0.5s ease;
        }
        
        @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        .animate-scale-in {
            animation: scaleIn 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        
        .animate-scale-out {
            animation: scaleOut 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        @keyframes scaleOut {
            from { transform: scale(1); opacity: 1; }
            to { transform: scale(0.8); opacity: 0; }
        }
        
        .animate-fade-in {
            animation: fadeIn 0.5s ease;
        }
        
        .animate-hover {
            animation: hoverFloat 0.3s ease;
        }
        
        @keyframes hoverFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-2px); }
        }
        
        .animate-success {
            animation: success 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        @keyframes success {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        .animate-celebrate {
            animation: celebrate 0.5s ease;
        }
        
        @keyframes celebrate {
            0% { transform: scale(1) rotate(0deg); }
            25% { transform: scale(1.3) rotate(-10deg); }
            50% { transform: scale(1.3) rotate(10deg); }
            75% { transform: scale(1.3) rotate(-10deg); }
            100% { transform: scale(1) rotate(0deg); }
        }
        
        .theme-transition * {
            transition: background-color 0.4s ease,
                        color 0.4s ease,
                        border-color 0.4s ease,
                        box-shadow 0.4s ease;
        }
        
        @keyframes ripple {
            to {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
        
        @keyframes errorRipple {
            to {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
        
        @keyframes successRipple {
            to {
                width: 500px;
                height: 500px;
                opacity: 0;
            }
        }
        
        @keyframes modalShimmer {
            to {
                left: 100%;
            }
        }
        
        @keyframes sweepClear {
            from {
                transform: translateX(-100%);
            }
            to {
                transform: translateX(100%);
            }
        }
        
        @keyframes milestoneCelebration {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            20% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.2);
            }
            40%, 80% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        .new-task {
            position: relative;
        }
        
        .new-badge {
            position: absolute;
            top: -8px;
            right: -8px;
            background: var(--gradient-accent);
            color: white;
            padding: 0.25rem 0.5rem;
            border-radius: 12px;
            font-size: 0.7rem;
            font-weight: 700;
            animation: badgePulse 2s infinite;
            z-index: 1;
            box-shadow: var(--shadow-sm);
        }
        
        @keyframes badgePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        .terminal-text {
            font-family: 'Courier New', monospace;
            color: #10b981;
            text-shadow: 0 0 5px rgba(16, 185, 129, 0.5);
        }
    `;
    
    document.head.appendChild(style);
    
    // Add initial loading animation
    const loading = document.createElement('div');
    loading.className = 'loading-spinner';
    loading.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 10000;
    `;
    document.body.appendChild(loading);
    
    setTimeout(() => {
        loading.remove();
    }, 1000);
});