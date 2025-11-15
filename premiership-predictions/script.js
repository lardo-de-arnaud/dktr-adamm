// Premiership Predictions App
// Store predictions in localStorage
class PredictionManager {
    constructor() {
        this.predictions = this.loadPredictions();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderPredictions();
        this.updateStats();
    }

    setupEventListeners() {
        const form = document.getElementById('predictionForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPrediction();
        });
    }

    addPrediction() {
        const homeTeam = document.getElementById('homeTeam').value.trim();
        const awayTeam = document.getElementById('awayTeam').value.trim();
        const prediction = document.getElementById('prediction').value;
        const confidence = parseInt(document.getElementById('confidence').value);

        if (!homeTeam || !awayTeam || !prediction) {
            alert('Please fill in all fields');
            return;
        }

        const newPrediction = {
            id: Date.now(),
            homeTeam,
            awayTeam,
            prediction,
            confidence,
            timestamp: new Date().toISOString()
        };

        this.predictions.push(newPrediction);
        this.savePredictions();
        this.renderPredictions();
        this.updateStats();
        
        // Clear form
        document.getElementById('predictionForm').reset();
        document.getElementById('confidence').value = 50;
        
        // Show success feedback
        this.showNotification('Prediction added successfully!');
    }

    deletePrediction(id) {
        this.predictions = this.predictions.filter(p => p.id !== id);
        this.savePredictions();
        this.renderPredictions();
        this.updateStats();
        this.showNotification('Prediction deleted');
    }

    renderPredictions() {
        const container = document.getElementById('predictionsContainer');
        
        if (this.predictions.length === 0) {
            container.innerHTML = '<p class="no-predictions">No predictions yet. Add your first prediction above!</p>';
            return;
        }

        container.innerHTML = this.predictions
            .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
            .map(prediction => this.createPredictionCard(prediction))
            .join('');

        // Add delete event listeners
        container.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                if (confirm('Are you sure you want to delete this prediction?')) {
                    this.deletePrediction(id);
                }
            });
        });
    }

    createPredictionCard(prediction) {
        const outcomeText = {
            'home': 'Home Win',
            'draw': 'Draw',
            'away': 'Away Win'
        };

        const outcomeClass = {
            'home': 'outcome-home',
            'draw': 'outcome-draw',
            'away': 'outcome-away'
        };

        const date = new Date(prediction.timestamp);
        const formattedDate = date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });

        return `
            <div class="prediction-card">
                <div class="match-info">
                    ${this.escapeHtml(prediction.homeTeam)} vs ${this.escapeHtml(prediction.awayTeam)}
                </div>
                <div class="prediction-details">
                    <span class="prediction-outcome ${outcomeClass[prediction.prediction]}">
                        ${outcomeText[prediction.prediction]}
                    </span>
                    <span class="confidence-badge">
                        ${prediction.confidence}% confidence
                    </span>
                    <span style="color: #999; font-size: 0.9em;">${formattedDate}</span>
                    <button class="btn-delete" data-id="${prediction.id}">Delete</button>
                </div>
            </div>
        `;
    }

    updateStats() {
        const totalPredictions = this.predictions.length;
        document.getElementById('totalPredictions').textContent = totalPredictions;

        if (totalPredictions > 0) {
            const avgConfidence = Math.round(
                this.predictions.reduce((sum, p) => sum + p.confidence, 0) / totalPredictions
            );
            document.getElementById('avgConfidence').textContent = `${avgConfidence}%`;
        } else {
            document.getElementById('avgConfidence').textContent = '0%';
        }
    }

    loadPredictions() {
        try {
            const stored = localStorage.getItem('premiership-predictions');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading predictions:', error);
            return [];
        }
    }

    savePredictions() {
        try {
            localStorage.setItem('premiership-predictions', JSON.stringify(this.predictions));
        } catch (error) {
            console.error('Error saving predictions:', error);
            alert('Error saving prediction. Please try again.');
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message) {
        // Simple notification - could be enhanced with a toast/notification library
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4caf50;
            color: white;
            padding: 15px 25px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PredictionManager();
});
