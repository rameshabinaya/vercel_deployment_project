class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.gridSize = 20;
        this.tileCount = this.canvas.width / this.gridSize;
        
        // Game state
        this.snake = [{ x: 10, y: 10 }];
        this.food = this.generateFood();
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameSpeed = 150;
        this.baseSpeed = 150;
        this.particles = [];
        
        // Performance optimization
        this.lastFrameTime = 0;
        this.frameRate = 60;
        this.frameInterval = 1000 / this.frameRate;
        
        // Sound system
        this.audioContext = null;
        this.soundEnabled = true;
        this.initAudio();
        
        // DOM elements
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('highScore');
        this.gameOverlay = document.getElementById('gameOverlay');
        this.overlayTitle = document.getElementById('overlayTitle');
        this.overlayMessage = document.getElementById('overlayMessage');
        this.pauseButton = document.getElementById('pauseBtn');
        this.resetButton = document.getElementById('resetBtn');
        this.soundToggle = document.getElementById('soundToggle');
        this.mobileControls = document.querySelectorAll('.mobile-control-btn');
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.updateScore();
        this.updateHighScore();
        this.setupEventListeners();
        this.showStartScreen();
    }
    
    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
            this.soundEnabled = false;
        }
    }
    
    playSound(frequency, duration, type = 'sine') {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    playEatSound() {
        this.playSound(800, 0.1, 'square');
        setTimeout(() => this.playSound(1000, 0.1, 'square'), 50);
    }
    
    playGameOverSound() {
        this.playSound(200, 0.5, 'sawtooth');
        setTimeout(() => this.playSound(150, 0.5, 'sawtooth'), 200);
        setTimeout(() => this.playSound(100, 0.8, 'sawtooth'), 400);
    }
    
    playMoveSound() {
        this.playSound(300, 0.05, 'triangle');
    }
    
    setupEventListeners() {
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Button controls
        this.pauseButton.addEventListener('click', () => this.togglePause());
        this.resetButton.addEventListener('click', () => this.resetGame());
        this.soundToggle.addEventListener('click', () => this.toggleSound());
        
        // Mobile touch controls
        this.mobileControls.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const direction = e.target.dataset.direction;
                this.handleMobileInput(direction);
            });
        });
        
        // Prevent arrow keys from scrolling the page
        window.addEventListener('keydown', (e) => {
            if(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
        });
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.soundToggle.textContent = this.soundEnabled ? '🔊 Sound' : '🔇 Muted';
        
        if (this.soundEnabled && !this.audioContext) {
            this.initAudio();
        }
    }
    
    handleKeyPress(e) {
        if (!this.gameRunning && e.code === 'Space') {
            this.resetGame();
            this.startGame();
            return;
        }
        
        if (!this.gameRunning || this.gamePaused) return;
        
        const keyPressed = e.code;
        const goingUp = this.dy === -1;
        const goingDown = this.dy === 1;
        const goingRight = this.dx === 1;
        const goingLeft = this.dx === -1;
        
        switch (keyPressed) {
            case 'ArrowLeft':
                if (!goingRight) {
                    this.dx = -1;
                    this.dy = 0;
                    this.playMoveSound();
                }
                break;
            case 'ArrowUp':
                if (!goingDown) {
                    this.dx = 0;
                    this.dy = -1;
                    this.playMoveSound();
                }
                break;
            case 'ArrowRight':
                if (!goingLeft) {
                    this.dx = 1;
                    this.dy = 0;
                    this.playMoveSound();
                }
                break;
            case 'ArrowDown':
                if (!goingUp) {
                    this.dx = 0;
                    this.dy = 1;
                    this.playMoveSound();
                }
                break;
        }
    }
    
    handleMobileInput(direction) {
        if (!this.gameRunning || this.gamePaused) return;
        
        const goingUp = this.dy === -1;
        const goingDown = this.dy === 1;
        const goingRight = this.dx === 1;
        const goingLeft = this.dx === -1;
        
        switch (direction) {
            case 'left':
                if (!goingRight) {
                    this.dx = -1;
                    this.dy = 0;
                    this.playMoveSound();
                }
                break;
            case 'up':
                if (!goingDown) {
                    this.dx = 0;
                    this.dy = -1;
                    this.playMoveSound();
                }
                break;
            case 'right':
                if (!goingLeft) {
                    this.dx = 1;
                    this.dy = 0;
                    this.playMoveSound();
                }
                break;
            case 'down':
                if (!goingUp) {
                    this.dx = 0;
                    this.dy = 1;
                    this.playMoveSound();
                }
                break;
        }
    }
    
    startGame() {
        this.gameRunning = true;
        this.gamePaused = false;
        this.hideOverlay();
        this.pauseButton.disabled = false;
        this.gameLoop();
    }
    
    togglePause() {
        if (!this.gameRunning) return;
        
        this.gamePaused = !this.gamePaused;
        this.pauseButton.textContent = this.gamePaused ? 'Resume' : 'Pause';
        
        if (this.gamePaused) {
            this.showOverlay('Game Paused', 'Press Resume to continue');
        } else {
            this.hideOverlay();
            this.gameLoop();
        }
    }
    
    resetGame() {
        this.gameRunning = false;
        this.gamePaused = false;
        this.snake = [{ x: 10, y: 10 }];
        this.food = this.generateFood();
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameSpeed = this.baseSpeed;
        this.particles = [];
        this.updateScore();
        this.pauseButton.textContent = 'Pause';
        this.pauseButton.disabled = true;
        this.showStartScreen();
        this.clearCanvas();
        this.drawGame();
    }
    
    gameLoop(currentTime = 0) {
        if (!this.gameRunning || this.gamePaused) return;
        
        // Frame rate control
        if (currentTime - this.lastFrameTime >= this.gameSpeed) {
            this.clearCanvas();
            this.moveSnake();
            this.updateParticles();
            this.drawGame();
            this.checkGameOver();
            this.lastFrameTime = currentTime;
        }
        
        if (this.gameRunning) {
            requestAnimationFrame((time) => this.gameLoop(time));
        }
    }
    
    clearCanvas() {
        this.ctx.fillStyle = '#2d3748';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    drawGame() {
        this.drawFood();
        this.drawSnake();
        this.drawParticles();
    }
    
    drawSnake() {
        this.snake.forEach((segment, index) => {
            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            const centerX = x + this.gridSize / 2;
            const centerY = y + this.gridSize / 2;
            const radius = this.gridSize / 2 - 2;
            
            if (index === 0) {
                // Enhanced snake head with rounded shape and gradient
                const gradient = this.ctx.createRadialGradient(
                    centerX - 3, centerY - 3, 0,
                    centerX, centerY, radius
                );
                gradient.addColorStop(0, '#66d9a3');
                gradient.addColorStop(0.7, '#48cc6c');
                gradient.addColorStop(1, '#2d7d32');
                
                this.ctx.fillStyle = gradient;
                this.ctx.beginPath();
                this.ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
                this.ctx.fill();
                
                // Add snake eyes
                this.ctx.fillStyle = '#1a1a1a';
                const eyeSize = 2;
                const eyeOffset = 4;
                
                // Determine eye position based on direction
                let eyeX1, eyeY1, eyeX2, eyeY2;
                if (this.dx === 1) { // Moving right
                    eyeX1 = centerX + eyeOffset;
                    eyeY1 = centerY - 3;
                    eyeX2 = centerX + eyeOffset;
                    eyeY2 = centerY + 3;
                } else if (this.dx === -1) { // Moving left
                    eyeX1 = centerX - eyeOffset;
                    eyeY1 = centerY - 3;
                    eyeX2 = centerX - eyeOffset;
                    eyeY2 = centerY + 3;
                } else if (this.dy === -1) { // Moving up
                    eyeX1 = centerX - 3;
                    eyeY1 = centerY - eyeOffset;
                    eyeX2 = centerX + 3;
                    eyeY2 = centerY - eyeOffset;
                } else { // Moving down or stationary
                    eyeX1 = centerX - 3;
                    eyeY1 = centerY + eyeOffset;
                    eyeX2 = centerX + 3;
                    eyeY2 = centerY + eyeOffset;
                }
                
                // Draw eyes
                this.ctx.beginPath();
                this.ctx.arc(eyeX1, eyeY1, eyeSize, 0, 2 * Math.PI);
                this.ctx.fill();
                this.ctx.beginPath();
                this.ctx.arc(eyeX2, eyeY2, eyeSize, 0, 2 * Math.PI);
                this.ctx.fill();
                
                // Add eye shine
                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath();
                this.ctx.arc(eyeX1 - 0.5, eyeY1 - 0.5, 0.8, 0, 2 * Math.PI);
                this.ctx.fill();
                this.ctx.beginPath();
                this.ctx.arc(eyeX2 - 0.5, eyeY2 - 0.5, 0.8, 0, 2 * Math.PI);
                this.ctx.fill();
                
            } else {
                // Body segments with rounded shape and gradient transparency
                const alpha = Math.max(0.6, 1 - (index * 0.04));
                const bodyRadius = radius - (index * 0.5);
                
                const bodyGradient = this.ctx.createRadialGradient(
                    centerX - 2, centerY - 2, 0,
                    centerX, centerY, bodyRadius
                );
                bodyGradient.addColorStop(0, `rgba(102, 217, 163, ${alpha})`);
                bodyGradient.addColorStop(0.7, `rgba(72, 204, 108, ${alpha})`);
                bodyGradient.addColorStop(1, `rgba(45, 125, 50, ${alpha})`);
                
                this.ctx.fillStyle = bodyGradient;
                this.ctx.beginPath();
                this.ctx.arc(centerX, centerY, Math.max(bodyRadius, 4), 0, 2 * Math.PI);
                this.ctx.fill();
                
                // Add subtle scale pattern
                if (index % 2 === 0) {
                    this.ctx.fillStyle = `rgba(45, 125, 50, ${alpha * 0.3})`;
                    this.ctx.beginPath();
                    this.ctx.arc(centerX, centerY, Math.max(bodyRadius - 2, 2), 0, 2 * Math.PI);
                    this.ctx.fill();
                }
            }
            
            // Add subtle border for definition
            this.ctx.strokeStyle = `rgba(45, 125, 50, 0.8)`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
            this.ctx.stroke();
        });
    }
    
    drawFood() {
        const x = this.food.x * this.gridSize;
        const y = this.food.y * this.gridSize;
        const centerX = x + this.gridSize / 2;
        const centerY = y + this.gridSize / 2;
        
        // Enhanced apple with pulsing effect
        const time = Date.now() * 0.005;
        const pulseSize = Math.sin(time) * 1 + (this.gridSize / 2 - 2);
        
        // Outer glow for apple
        const glowGradient = this.ctx.createRadialGradient(
            centerX, centerY, 0,
            centerX, centerY, pulseSize + 8
        );
        glowGradient.addColorStop(0, 'rgba(220, 38, 38, 0.6)');
        glowGradient.addColorStop(0.7, 'rgba(220, 38, 38, 0.3)');
        glowGradient.addColorStop(1, 'rgba(220, 38, 38, 0)');
        
        this.ctx.fillStyle = glowGradient;
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, pulseSize + 8, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Main apple body (slightly flattened circle for apple shape)
        this.ctx.save();
        this.ctx.translate(centerX, centerY);
        this.ctx.scale(1, 0.9); // Slightly flatten the apple
        
        const appleGradient = this.ctx.createRadialGradient(
            -3, -3, 0,
            0, 0, pulseSize
        );
        appleGradient.addColorStop(0, '#ff6b6b');
        appleGradient.addColorStop(0.3, '#dc2626');
        appleGradient.addColorStop(0.8, '#b91c1c');
        appleGradient.addColorStop(1, '#991b1b');
        
        this.ctx.fillStyle = appleGradient;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, pulseSize, 0, 2 * Math.PI);
        this.ctx.fill();
        
        this.ctx.restore();
        
        // Apple stem
        this.ctx.fillStyle = '#65a30d';
        this.ctx.fillRect(centerX - 1, y + 2, 2, 4);
        
        // Apple leaf
        this.ctx.fillStyle = '#84cc16';
        this.ctx.beginPath();
        this.ctx.ellipse(centerX + 3, y + 4, 3, 2, Math.PI / 6, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Apple shine effect (larger and more prominent)
        const shineGradient = this.ctx.createRadialGradient(
            centerX - 4, centerY - 4, 0,
            centerX - 4, centerY - 4, 6
        );
        shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        shineGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
        shineGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        this.ctx.fillStyle = shineGradient;
        this.ctx.beginPath();
        this.ctx.ellipse(centerX - 4, centerY - 4, 6, 4, -Math.PI / 6, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Apple dimple at the top
        this.ctx.fillStyle = 'rgba(139, 69, 19, 0.3)';
        this.ctx.beginPath();
        this.ctx.arc(centerX, y + 6, 2, 0, Math.PI);
        this.ctx.fill();
        
        // Subtle apple texture lines
        this.ctx.strokeStyle = 'rgba(185, 28, 28, 0.3)';
        this.ctx.lineWidth = 0.5;
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, pulseSize - 2, Math.PI / 6, Math.PI / 3);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, pulseSize - 4, Math.PI / 4, Math.PI / 2);
        this.ctx.stroke();
    }
    
    moveSnake() {
        const head = { x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy };
        this.snake.unshift(head);
        
        // Check if food is eaten
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.updateScore();
            this.createParticles(this.food.x, this.food.y);
            this.playEatSound();
            
            // Speed progression - game gets faster as score increases
            this.gameSpeed = Math.max(80, this.baseSpeed - Math.floor(this.score / 50) * 10);
            
            // Score animation
            this.scoreElement.classList.add('score-increase');
            setTimeout(() => {
                this.scoreElement.classList.remove('score-increase');
            }, 300);
            
            this.food = this.generateFood();
        } else {
            this.snake.pop();
        }
    }
    
    generateFood() {
        let food;
        do {
            food = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } while (this.snake.some(segment => segment.x === food.x && segment.y === food.y));
        
        return food;
    }
    
    createParticles(x, y) {
        for (let i = 0; i < 8; i++) {
            this.particles.push({
                x: x * this.gridSize + this.gridSize / 2,
                y: y * this.gridSize + this.gridSize / 2,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                life: 1,
                decay: 0.02
            });
        }
    }
    
    updateParticles() {
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            return particle.life > 0;
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = '#f56565';
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, 2, 0, 2 * Math.PI);
            this.ctx.fill();
            this.ctx.restore();
        });
    }
    
    checkGameOver() {
        const head = this.snake[0];
        
        // Check wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.endGame();
            return;
        }
        
        // Check self collision
        for (let i = 1; i < this.snake.length; i++) {
            if (head.x === this.snake[i].x && head.y === this.snake[i].y) {
                this.endGame();
                return;
            }
        }
    }
    
    endGame() {
        this.gameRunning = false;
        this.gamePaused = false;
        this.pauseButton.disabled = true;
        this.pauseButton.textContent = 'Pause';
        this.playGameOverSound();
        
        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('snakeHighScore', this.highScore);
            this.updateHighScore();
        }
        
        // Add game over animation
        this.canvas.classList.add('game-over-animation');
        setTimeout(() => {
            this.canvas.classList.remove('game-over-animation');
        }, 500);
        
        this.showGameOverScreen();
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    updateHighScore() {
        this.highScoreElement.textContent = this.highScore;
    }
    
    showStartScreen() {
        this.overlayTitle.textContent = 'Press SPACE to Start';
        this.overlayMessage.textContent = 'Use arrow keys to move';
        this.showOverlay();
    }
    
    showGameOverScreen() {
        this.overlayTitle.textContent = 'Game Over!';
        this.overlayMessage.textContent = `Final Score: ${this.score} - Press SPACE to restart`;
        this.showOverlay();
    }
    
    showOverlay(title, message) {
        if (title) this.overlayTitle.textContent = title;
        if (message) this.overlayMessage.textContent = message;
        this.gameOverlay.classList.remove('hidden');
    }
    
    hideOverlay() {
        this.gameOverlay.classList.add('hidden');
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});