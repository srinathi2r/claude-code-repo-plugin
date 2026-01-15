# Claude Code Office Visualizer 🏢

A fun, interactive visualization that shows Claude Code's agent system as a team of workers collaborating in an office environment. Watch as AI agents are hired, learn new skills, work on tasks, share information, and complete projects!

## Features

- **Agent Hiring**: New agents join the team and settle into their desks
- **Skill Development**: Agents learn new skills in the training room
- **Task Management**: Watch agents work on and complete various tasks
- **Collaboration**: Agents share information and collaborate with each other
- **Real-time Stats**: Track active agents, completed tasks, info exchanges, and skills acquired
- **Activity Log**: Detailed log of all office activities
- **Demo Mode**: Automated demo that shows the office in action

## Office Areas

### 📋 Reception
Where new agents first arrive when they're hired

### 💼 Work Desks
The main workspace with 6 desks where agents work on tasks

### 🎓 Training Room
Where agents learn new skills and acquire expertise

### 🤝 Collaboration Zone
Where agents meet to share information and collaborate

### ✅ Completed Work
Showcase of recently completed tasks

## Agent Types

The office can hire different types of agents, each with unique capabilities:

- **🔧 Bash**: Command-line and system operations specialist
- **🔍 Explore**: Codebase exploration and research expert
- **📋 Plan**: Planning and architecture specialist
- **🤖 General**: General-purpose problem solver
- **🧪 Test**: Testing and quality assurance expert
- **🏗️ Build**: Build and deployment specialist

## Skills

Agents can learn various skills including:
- Python, JavaScript, Git, Docker
- API, Testing, Debug, Refactor
- Deploy, Monitor, Optimize, Review

## Getting Started

### Option 1: Open Directly in Browser

Simply open `index.html` in your web browser:

```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

### Option 2: Run with Local Server

```bash
# Using Python 3
python3 -m http.server 8080

# Or using Python 2
python -m SimpleHTTPServer 8080

# Using npm (if you have Node.js)
npm start
```

Then open your browser to `http://localhost:8080`

## How to Use

### Interactive Controls

- **Start Demo**: Launches automated demo mode with random agent activities
- **Clear Office**: Removes all agents and resets the office
- **Hire Agent**: Manually hire a new agent

### Demo Mode

Click "Start Demo" to watch an automated simulation:
1. Agents are automatically hired
2. They learn new skills
3. Get assigned random tasks
4. Collaborate with team members
5. Complete work and return to their desks

### Manual Mode

You can also manually control the office:
1. Click "Hire Agent" to add new team members
2. Watch them naturally progress through onboarding
3. See them learn skills and work on tasks

## Visualizing Real Claude Code Activity

While this demo runs in simulation mode, the visualization is designed to represent how Claude Code actually works with its agent system:

- **Subagents**: Each agent represents a specialized subagent (Bash, Explore, Plan, etc.)
- **Task Assignment**: Tasks represent actual work Claude Code performs
- **Information Sharing**: Collaboration represents agents passing context and results
- **Skill Acquisition**: Represents agents accessing different tools and capabilities
- **Completion**: Shows when agents finish their assigned work

## Extending the Plugin

To integrate with real Claude Code agent activity, you could:

1. **Hook into Agent Events**: Monitor Claude Code's agent creation and completion
2. **Parse Activity Logs**: Read Claude Code's activity logs and visualize them
3. **WebSocket Connection**: Create a real-time connection to Claude Code's agent system
4. **API Integration**: If Claude Code exposes agent APIs, connect to them

## File Structure

```
claude-code-office-visualizer/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── office.js       # Agent logic and visualization
├── package.json    # Project metadata
└── README.md       # This file
```

## Customization

### Adding New Agent Types

Edit the `agentTypes` array in `office.js`:

```javascript
this.agentTypes = [
    { type: 'YourType', avatar: '🎯', color: '#abc123' },
    // ...
];
```

### Adding New Skills

Edit the `skills` array in `office.js`:

```javascript
this.skills = [
    'YourSkill', 'AnotherSkill',
    // ...
];
```

### Adding New Tasks

Edit the `tasks` array in `office.js`:

```javascript
this.tasks = [
    'Your custom task description',
    // ...
];
```

## Technical Details

- **Pure HTML/CSS/JavaScript**: No frameworks or dependencies required
- **Responsive Design**: Works on desktop and tablet screens
- **Smooth Animations**: CSS animations for all transitions
- **Modular Code**: Easy to extend and customize
- **Event-Driven**: Clean event handling and state management

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Future Enhancements

Potential additions:
- [ ] Real-time integration with Claude Code
- [ ] Agent performance metrics
- [ ] Task priority visualization
- [ ] Team chat/communication visualization
- [ ] Export activity reports
- [ ] Custom themes
- [ ] Sound effects
- [ ] Agent avatars customization

## Contributing

Feel free to fork and enhance this visualization! Some ideas:
- Add more office areas (meeting rooms, break room)
- Implement agent specialization paths
- Add visual effects for different task types
- Create performance dashboards
- Add time-of-day effects (morning rush, quiet hours)

## License

MIT License - Feel free to use and modify as needed!

## Credits

Created as a fun visualization of Claude Code's multi-agent system. Inspired by the way teams collaborate in real offices!

---

**Enjoy watching your AI team at work!** 🤖✨
