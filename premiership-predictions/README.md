# Premiership Predictions

A simple HTML and JavaScript application for tracking your premiership football match predictions.

## Features

- **Add Predictions**: Enter home team, away team, predicted outcome, and confidence level
- **View Predictions**: See all your predictions in a clean, organized layout
- **Delete Predictions**: Remove predictions you no longer want to track
- **Statistics**: View total predictions and average confidence level
- **Persistent Storage**: All predictions are saved in browser's localStorage
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## How to Use

1. Open `index.html` in your web browser
2. Fill in the prediction form:
   - Enter the home team name
   - Enter the away team name
   - Select your prediction (Home Win, Draw, or Away Win)
   - Set your confidence level (1-100%)
3. Click "Add Prediction" to save your prediction
4. View all your predictions below the form
5. Delete predictions by clicking the "Delete" button on any prediction card
6. Monitor your statistics at the bottom of the page

## Technologies Used

- HTML5
- CSS3 (with modern features like Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- localStorage API for data persistence

## File Structure

```
premiership-predictions/
├── index.html       # Main HTML file
├── style.css        # Stylesheet
├── script.js        # JavaScript logic
└── README.md        # This file
```

## Browser Compatibility

This application works in all modern browsers that support:
- localStorage
- ES6 JavaScript features
- CSS Grid and Flexbox

## Future Enhancements

Possible improvements for future versions:
- Export/import predictions as JSON
- Match result tracking (actual outcomes)
- Prediction accuracy statistics
- Team logos and colors
- Multiple leagues support
- Dark mode
