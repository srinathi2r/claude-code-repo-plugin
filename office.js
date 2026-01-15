// Claude Code Office Visualizer
class ClaudeOffice {
    constructor() {
        this.agents = new Map();
        this.stats = {
            activeAgents: 0,
            tasksCompleted: 0,
            infoExchanges: 0,
            skillsAcquired: 0
        };
        this.agentCounter = 0;
        this.demoMode = false;
        this.demoInterval = null;

        this.agentTypes = [
            { type: 'Bash', avatar: '🔧', color: '#667eea' },
            { type: 'Explore', avatar: '🔍', color: '#6c5ce7' },
            { type: 'Plan', avatar: '📋', color: '#0984e3' },
            { type: 'General', avatar: '🤖', color: '#00b894' },
            { type: 'Test', avatar: '🧪', color: '#fdcb6e' },
            { type: 'Build', avatar: '🏗️', color: '#ff7675' }
        ];

        this.skills = [
            'Python', 'JavaScript', 'Git', 'Docker', 'API', 'Testing',
            'Debug', 'Refactor', 'Deploy', 'Monitor', 'Optimize', 'Review'
        ];

        this.tasks = [
            'Fix authentication bug',
            'Implement user dashboard',
            'Optimize database queries',
            'Add API endpoint',
            'Write unit tests',
            'Update documentation',
            'Refactor legacy code',
            'Deploy to production',
            'Review pull request',
            'Setup CI/CD pipeline',
            'Investigate performance issue',
            'Design new feature'
        ];

        this.init();
    }

    init() {
        // Setup event listeners
        document.getElementById('demoBtn').addEventListener('click', () => this.toggleDemo());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearOffice());
        document.getElementById('hireBtn').addEventListener('click', () => this.hireAgent());

        this.log('🏢 Office is now open!', 'system');
    }

    toggleDemo() {
        this.demoMode = !this.demoMode;
        const btn = document.getElementById('demoBtn');

        if (this.demoMode) {
            btn.textContent = 'Stop Demo';
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-secondary');
            this.startDemo();
        } else {
            btn.textContent = 'Start Demo';
            btn.classList.remove('btn-secondary');
            btn.classList.add('btn-primary');
            this.stopDemo();
        }
    }

    startDemo() {
        this.log('🎬 Demo mode started - watch the agents work!', 'system');

        // Hire initial agents
        setTimeout(() => this.hireAgent(), 500);
        setTimeout(() => this.hireAgent(), 1500);
        setTimeout(() => this.hireAgent(), 2500);

        // Random actions
        this.demoInterval = setInterval(() => {
            if (!this.demoMode) return;

            const action = Math.random();
            const agentArray = Array.from(this.agents.values());

            if (action < 0.3 && agentArray.length < 8) {
                this.hireAgent();
            } else if (action < 0.5 && agentArray.length > 0) {
                const agent = agentArray[Math.floor(Math.random() * agentArray.length)];
                this.assignTask(agent);
            } else if (action < 0.7 && agentArray.length >= 2) {
                const agent1 = agentArray[Math.floor(Math.random() * agentArray.length)];
                const agent2 = agentArray[Math.floor(Math.random() * agentArray.length)];
                if (agent1.id !== agent2.id) {
                    this.shareInformation(agent1, agent2);
                }
            } else if (action < 0.85 && agentArray.length > 0) {
                const agent = agentArray[Math.floor(Math.random() * agentArray.length)];
                if (agent.skills.length < 4) {
                    this.learnSkill(agent);
                }
            }
        }, 3000);
    }

    stopDemo() {
        if (this.demoInterval) {
            clearInterval(this.demoInterval);
            this.demoInterval = null;
        }
        this.log('⏸️ Demo mode stopped', 'system');
    }

    clearOffice() {
        this.stopDemo();
        this.agents.clear();
        this.stats = {
            activeAgents: 0,
            tasksCompleted: 0,
            infoExchanges: 0,
            skillsAcquired: 0
        };

        // Clear all areas
        ['reception', 'workDesks', 'training', 'collab', 'completion'].forEach(area => {
            const element = document.getElementById(area);
            if (area === 'workDesks') {
                element.querySelectorAll('.desk').forEach(desk => {
                    desk.innerHTML = '';
                    desk.classList.remove('occupied');
                });
            } else {
                element.innerHTML = '';
            }
        });

        document.getElementById('log').innerHTML = '';
        this.updateStats();
        this.log('🧹 Office cleared!', 'system');
    }

    hireAgent() {
        const agentType = this.agentTypes[Math.floor(Math.random() * this.agentTypes.length)];
        const agent = {
            id: `agent-${++this.agentCounter}`,
            name: `Agent ${this.agentCounter}`,
            type: agentType.type,
            avatar: agentType.avatar,
            color: agentType.color,
            status: 'Joining team',
            currentTask: null,
            skills: [],
            progress: 0
        };

        this.agents.set(agent.id, agent);
        this.stats.activeAgents++;
        this.updateStats();

        // Add to reception first
        this.createAgentElement(agent, 'reception');
        this.log(`${agent.avatar} ${agent.name} (${agent.type}) hired and entering office`, 'hiring');

        // Move to desk after short delay
        setTimeout(() => {
            this.moveAgentToDesk(agent);
        }, 2000);
    }

    createAgentElement(agent, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const agentEl = document.createElement('div');
        agentEl.className = 'agent';
        agentEl.id = agent.id;
        agentEl.innerHTML = `
            <div class="agent-header">
                <div class="agent-avatar">${agent.avatar}</div>
                <div class="agent-name">${agent.name}</div>
                <div class="agent-type">${agent.type}</div>
            </div>
            <div class="agent-status">${agent.status}</div>
            <div class="agent-skills"></div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${agent.progress}%"></div>
            </div>
        `;

        if (containerId === 'workDesks') {
            // Find empty desk
            const desks = container.querySelectorAll('.desk');
            for (let desk of desks) {
                if (!desk.classList.contains('occupied')) {
                    desk.appendChild(agentEl);
                    desk.classList.add('occupied');
                    break;
                }
            }
        } else {
            container.appendChild(agentEl);
        }

        this.updateAgentElement(agent);
    }

    updateAgentElement(agent) {
        const agentEl = document.getElementById(agent.id);
        if (!agentEl) return;

        agentEl.querySelector('.agent-status').textContent = agent.status;
        agentEl.querySelector('.progress-fill').style.width = agent.progress + '%';

        const skillsContainer = agentEl.querySelector('.agent-skills');
        skillsContainer.innerHTML = agent.skills.map(skill =>
            `<span class="skill-badge">${skill}</span>`
        ).join('');
    }

    moveAgentToDesk(agent) {
        const oldEl = document.getElementById(agent.id);
        if (oldEl) {
            oldEl.remove();
        }

        agent.status = 'Ready for work';
        this.createAgentElement(agent, 'workDesks');
        this.log(`${agent.avatar} ${agent.name} settled at their desk`, 'system');

        // Give them a skill
        setTimeout(() => this.learnSkill(agent), 1000);
    }

    learnSkill(agent) {
        if (!this.agents.has(agent.id)) return;

        const availableSkills = this.skills.filter(s => !agent.skills.includes(s));
        if (availableSkills.length === 0) return;

        const skill = availableSkills[Math.floor(Math.random() * availableSkills.length)];

        // Move to training
        const oldEl = document.getElementById(agent.id);
        if (oldEl && oldEl.parentElement.classList.contains('desk')) {
            oldEl.parentElement.classList.remove('occupied');
        }
        if (oldEl) oldEl.remove();

        agent.status = `Learning ${skill}...`;
        agent.progress = 0;
        this.createAgentElement(agent, 'training');
        this.log(`${agent.avatar} ${agent.name} is learning ${skill}`, 'training');

        // Simulate learning progress
        const learnInterval = setInterval(() => {
            agent.progress += 20;
            this.updateAgentElement(agent);

            if (agent.progress >= 100) {
                clearInterval(learnInterval);
                agent.skills.push(skill);
                this.stats.skillsAcquired++;
                this.updateStats();
                this.log(`${agent.avatar} ${agent.name} mastered ${skill}! 🎓`, 'training');

                // Move back to desk
                setTimeout(() => {
                    const el = document.getElementById(agent.id);
                    if (el) el.remove();
                    agent.status = 'Ready for work';
                    agent.progress = 0;
                    this.createAgentElement(agent, 'workDesks');
                }, 1000);
            }
        }, 500);
    }

    assignTask(agent) {
        if (!this.agents.has(agent.id) || agent.currentTask) return;

        const task = this.tasks[Math.floor(Math.random() * this.tasks.length)];
        agent.currentTask = task;
        agent.status = `Working on: ${task}`;
        agent.progress = 0;

        this.updateAgentElement(agent);
        this.log(`${agent.avatar} ${agent.name} started: "${task}"`, 'working');

        // Simulate work progress
        const workInterval = setInterval(() => {
            agent.progress += 15;
            this.updateAgentElement(agent);

            if (agent.progress >= 100) {
                clearInterval(workInterval);
                this.completeTask(agent);
            }
        }, 800);
    }

    completeTask(agent) {
        if (!agent.currentTask) return;

        const task = agent.currentTask;

        // Move to completion area
        const oldEl = document.getElementById(agent.id);
        if (oldEl && oldEl.parentElement.classList.contains('desk')) {
            oldEl.parentElement.classList.remove('occupied');
        }
        if (oldEl) oldEl.remove();

        // Add completed work
        const completionArea = document.getElementById('completion');
        const workEl = document.createElement('div');
        workEl.className = 'completed-work';
        workEl.innerHTML = `
            <div class="completed-work-title">✅ ${task}</div>
            <div class="completed-work-by">by ${agent.name}</div>
        `;
        completionArea.prepend(workEl);

        // Keep only last 5 completed works
        while (completionArea.children.length > 5) {
            completionArea.removeChild(completionArea.lastChild);
        }

        this.stats.tasksCompleted++;
        this.updateStats();
        this.log(`${agent.avatar} ${agent.name} completed: "${task}" ✅`, 'completed');

        // Reset agent and move back to desk
        setTimeout(() => {
            agent.currentTask = null;
            agent.status = 'Ready for work';
            agent.progress = 0;
            this.createAgentElement(agent, 'workDesks');
        }, 2000);
    }

    shareInformation(agent1, agent2) {
        if (!this.agents.has(agent1.id) || !this.agents.has(agent2.id)) return;

        // Move both to collab area
        [agent1, agent2].forEach(agent => {
            const oldEl = document.getElementById(agent.id);
            if (oldEl && oldEl.parentElement.classList.contains('desk')) {
                oldEl.parentElement.classList.remove('occupied');
            }
            if (oldEl) oldEl.remove();
            agent.status = 'Collaborating...';
            this.createAgentElement(agent, 'collab');
        });

        this.log(`${agent1.avatar} ${agent1.name} sharing info with ${agent2.avatar} ${agent2.name}`, 'collaborating');

        // Animate info packet
        this.animateInfoPacket();

        this.stats.infoExchanges++;
        this.updateStats();

        // Move back to desks
        setTimeout(() => {
            [agent1, agent2].forEach(agent => {
                const el = document.getElementById(agent.id);
                if (el) el.remove();
                agent.status = 'Ready for work';
                this.createAgentElement(agent, 'workDesks');
            });
            this.log(`${agent1.avatar} ${agent1.name} and ${agent2.avatar} ${agent2.name} finished collaborating`, 'collaborating');
        }, 3000);
    }

    animateInfoPacket() {
        const collabArea = document.getElementById('collab');
        const packet = document.createElement('div');
        packet.className = 'info-packet';
        packet.textContent = '📦';
        packet.style.animation = 'float 1s ease-in-out infinite';
        collabArea.appendChild(packet);

        setTimeout(() => packet.remove(), 2800);
    }

    updateStats() {
        document.getElementById('activeAgents').textContent = this.stats.activeAgents;
        document.getElementById('tasksCompleted').textContent = this.stats.tasksCompleted;
        document.getElementById('infoExchanges').textContent = this.stats.infoExchanges;
        document.getElementById('skillsAcquired').textContent = this.stats.skillsAcquired;
    }

    log(message, type = 'system') {
        const logContainer = document.getElementById('log');
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;

        const time = new Date().toLocaleTimeString();
        entry.innerHTML = `<span class="log-time">${time}</span>${message}`;

        logContainer.prepend(entry);

        // Keep only last 50 entries
        while (logContainer.children.length > 50) {
            logContainer.removeChild(logContainer.lastChild);
        }
    }
}

// Initialize the office when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.office = new ClaudeOffice();
});
