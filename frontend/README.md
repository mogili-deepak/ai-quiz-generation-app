# AI Quiz Generation App - Frontend

## Overview
React frontend for the AI Quiz Generation App featuring an intuitive interface for creating personalized quizzes, taking interactive assessments, and viewing detailed results.

## Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Quiz Interface**: Real-time timer, progress tracking, and question navigation
- **Comprehensive Form Validation**: Client-side validation with helpful error messages
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Accessibility**: WCAG compliant with keyboard navigation support

## Tech Stack
- **React 18**: Latest React with hooks and modern patterns
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **Axios**: HTTP client for API communication
- **React Router**: Client-side routing (ready for multi-page expansion)

## Quick Start

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- Backend API running (see backend README)

### Installation

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional):
   ```bash
   cp .env.example .env
   # Edit .env if you need to change the API URL
   ```

4. **Start development server**:
   ```bash
   npm start
   ```

5. **Open in browser**:
   Visit `http://localhost:3000`

## Environment Variables

Create a `.env` file in the frontend directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:8000/api

# App Configuration
REACT_APP_NAME=AI Quiz Generation App
REACT_APP_VERSION=1.0.0
```

## Project Structure

```
frontend/
├── public/
│   ├── index.html          # Main HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.js      # Navigation header
│   │   ├── QuizForm.js    # Quiz creation form
│   │   ├── QuizDisplay.js # Interactive quiz interface
│   │   └── QuizResults.js # Results display
│   ├── services/
│   │   └── api.js         # API service layer
│   ├── styles/            # CSS modules
│   │   ├── index.css      # Global styles
│   │   ├── App.css        # App component styles
│   │   ├── Navbar.css     # Navbar styles
│   │   ├── QuizForm.css   # Form styles
│   │   ├── QuizDisplay.css # Quiz interface styles
│   │   └── QuizResults.css # Results styles
│   ├── App.js             # Main app component
│   └── index.js           # App entry point
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## Component Details

### QuizForm Component
- **User Input**: Name, subject, specific topic, question count, difficulty level
- **Validation**: Real-time form validation with error messages
- **UI Features**: Range sliders, radio buttons, dropdown selectors
- **Preview**: Live preview of quiz parameters

### QuizDisplay Component
- **Timer**: Countdown timer with auto-submit
- **Navigation**: Previous/Next buttons and question grid navigation
- **Progress**: Visual progress bar and completion tracking
- **Responsive**: Touch-friendly on mobile devices

### QuizResults Component
- **Score Overview**: Visual score display with grade calculation
- **Detailed Analysis**: Question-by-question breakdown
- **Performance Feedback**: AI-generated feedback based on performance
- **Actions**: Retake quiz or create new quiz options

## Available Scripts

### Development
```bash
npm start          # Start development server
npm test           # Run test suite
npm run build      # Build for production
npm run eject      # Eject from Create React App
```

### Production Build
```bash
npm run build
# Creates optimized build in 'build' folder
```

## API Integration

The frontend communicates with the FastAPI backend through the `api.js` service:

```javascript
// Generate quiz
const quiz = await quizService.generateQuiz({
  name: "John Doe",
  subject: "Mathematics",
  specific_topic: "Calculus",
  num_questions: 10,
  difficulty_level: 3
});

// Submit answers
const results = await quizService.submitQuiz(quizId, {
  quiz_id: quizId,
  user_answers: answers,
  time_taken_minutes: timeTaken
});
```

## Styling System

### CSS Architecture
- **Global Styles**: Base styles and utilities in `index.css`
- **Component Styles**: Scoped styles for each component
- **Responsive Design**: Mobile-first approach with breakpoints
- **CSS Custom Properties**: For consistent theming

### Design Tokens
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #4CAF50;
  --warning-color: #FFC107;
  --error-color: #f44336;
  --text-color: #333;
  --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## Performance Optimization

### Bundle Size
- **Code Splitting**: Ready for route-based code splitting
- **Tree Shaking**: Unused code elimination
- **Asset Optimization**: Image and font optimization

### Runtime Performance
- **React Optimization**: Proper use of hooks and memo
- **API Caching**: Response caching for improved UX
- **Debounced Inputs**: Optimized form interactions

## Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Android Chrome 90+
- **Features**: ES6+, CSS Grid, Flexbox, CSS Custom Properties

## Testing

### Running Tests
```bash
npm test                    # Run tests in watch mode
npm test -- --coverage      # Run with coverage report
npm test -- --watchAll=false # Run once
```

### Test Structure
```
src/
├── components/
│   ├── __tests__/
│   │   ├── QuizForm.test.js
│   │   ├── QuizDisplay.test.js
│   │   └── QuizResults.test.js
│   └── ...
```

## Deployment

### Development
```bash
npm start
# Runs on http://localhost:3000
```

### Production
```bash
npm run build
npm install -g serve
serve -s build
```

### Docker
```bash
# Build Docker image
docker build -t ai-quiz-frontend .

# Run container
docker run -p 3000:80 ai-quiz-frontend
```

### Environment-Specific Builds
```bash
# Staging
REACT_APP_API_URL=https://staging-api.example.com npm run build

# Production
REACT_APP_API_URL=https://api.example.com npm run build
```

## Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Check if backend is running on port 8000
   - Verify CORS settings in backend
   - Check network/firewall settings

2. **Build Fails**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility
   - Verify all dependencies are installed

3. **Styling Issues**
   - Clear browser cache
   - Check CSS import paths
   - Verify CSS custom properties support

### Debug Mode
```bash
# Enable debug logging
DEBUG=true npm start

# Verbose logging
REACT_APP_LOG_LEVEL=debug npm start
```

## Contributing

### Development Workflow
1. Create feature branch
2. Make changes with proper testing
3. Ensure responsive design works
4. Test on multiple browsers/devices
5. Submit pull request

### Code Style
- Use functional components with hooks
- Follow React best practices
- Maintain consistent CSS methodology
- Add prop-types for type checking

## Future Enhancements

- **PWA Features**: Offline support, push notifications
- **Internationalization**: Multi-language support
- **Advanced Analytics**: Detailed performance metrics
- **Social Features**: Quiz sharing and leaderboards
- **Accessibility**: Enhanced screen reader support

## License

MIT License - see LICENSE file for details.
