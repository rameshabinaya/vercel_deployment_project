# 🐍 Snake Game

A modern, feature-rich implementation of the classic Snake game built with vanilla HTML5, CSS3, and JavaScript. Experience smooth gameplay with enhanced visuals, sound effects, and responsive design.

![Snake Game Preview](https://img.shields.io/badge/Game-Snake-green?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🎮 Features

### Core Gameplay
- **Classic Snake Mechanics**: Control a green snake to collect red apples
- **Smooth Movement**: Responsive controls with arrow keys
- **Progressive Difficulty**: Game speed increases as your score grows
- **Collision Detection**: Game ends when snake hits walls or itself
- **Score System**: Real-time scoring with high score persistence

### Visual Enhancements
- **Modern UI Design**: Glassmorphism effects and gradient backgrounds
- **Enhanced Graphics**: 
  - Gradient snake head with transparency fade body
  - Pulsing red apples with glow effects
  - Particle effects on food collection
- **Responsive Design**: Optimized for desktop and mobile devices
- **Smooth Animations**: CSS transitions and JavaScript animations

### Audio Features
- **Sound Effects**: Web Audio API integration
  - Movement sounds when changing direction
  - Food collection audio feedback
  - Game over sound sequences
- **Sound Toggle**: Mute/unmute functionality with visual indicator

### Mobile Support
- **Touch Controls**: Directional buttons for mobile gameplay
- **Responsive Layout**: Adaptive design for various screen sizes
- **Mobile-First Approach**: Optimized touch interactions

### Performance
- **60 FPS Gameplay**: Consistent frame rate with optimization
- **Efficient Rendering**: Optimized drawing methods
- **Memory Management**: Proper cleanup and resource management

## 🚀 Quick Start

### Prerequisites
- Modern web browser with HTML5 Canvas support
- Local web server (for optimal performance)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/snake-game.git
   cd snake-game
   ```

2. **Start a local server**
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in browser**
   Navigate to `http://localhost:8000` in your web browser

### Alternative: Direct File Access
You can also open `index.html` directly in your browser, though a local server is recommended for the best experience.

## 🎯 How to Play

1. **Start the Game**: Click "Start Game" or press SPACE
2. **Control the Snake**: 
   - **Desktop**: Use arrow keys (↑↓←→)
   - **Mobile**: Tap the directional buttons
3. **Collect Apples**: Guide the snake to eat red apples
4. **Avoid Collisions**: Don't hit walls or the snake's own body
5. **Beat Your High Score**: Try to achieve the highest score possible!

### Controls
- **Arrow Keys**: Move the snake (Desktop)
- **Touch Buttons**: Directional controls (Mobile)
- **SPACE**: Start/Restart game
- **Pause Button**: Pause/Resume gameplay
- **Reset Button**: Restart the current game
- **Sound Toggle**: Enable/Disable audio

## 📁 Project Structure

```
snake-game/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with modern design
├── script.js           # Game logic and functionality
├── README.md           # Project documentation
├── LICENSE             # MIT License
└── .gitignore          # Git ignore rules
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5 Canvas**: For game rendering
- **CSS3**: Modern styling with flexbox and animations
- **Vanilla JavaScript**: ES6+ features and classes
- **Web Audio API**: Sound effects and audio management
- **Local Storage**: High score persistence

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- Frame rate limiting (60 FPS)
- Efficient collision detection
- Optimized rendering pipeline
- Memory leak prevention

## 🎨 Customization

### Modifying Colors
Edit the color values in `script.js`:
```javascript
// Snake colors
gradient.addColorStop(0, '#48cc6c'); // Head color
this.ctx.fillStyle = `rgba(56, 142, 60, ${alpha})`; // Body color

// Apple colors
this.ctx.fillStyle = '#dc2626'; // Apple color
```

### Adjusting Game Speed
Modify the speed settings in `script.js`:
```javascript
this.gameSpeed = 150; // Initial speed (lower = faster)
this.baseSpeed = 150; // Base speed for calculations
```

### Canvas Size
Update canvas dimensions in `index.html`:
```html
<canvas id="gameCanvas" width="400" height="400"></canvas>
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Setup
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the classic Nokia Snake game
- Built with modern web technologies
- Designed for educational and entertainment purposes

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the browser console for error messages
- Ensure you're using a supported browser

---

**Enjoy playing Snake! 🐍🍎**