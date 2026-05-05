# Contributing to Prepwise AI

Thank you for your interest in contributing to Prepwise AI! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/prepwise-ai/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots (if applicable)
   - Environment details (OS, browser, Node version)

### Suggesting Features

1. Check existing feature requests in [Issues](https://github.com/yourusername/prepwise-ai/issues)
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Possible implementation approach
   - Any relevant examples or mockups

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/prepwise-ai.git
   cd prepwise-ai
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   - Test manually in development
   - Ensure no existing features are broken
   - Add tests if applicable

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   **Commit Message Format:**
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting)
   - `refactor:` - Code refactoring
   - `test:` - Adding tests
   - `chore:` - Maintenance tasks

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template
   - Link related issues

## Development Setup

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- OpenRouter API key

### Installation
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running Locally
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type when possible
- Use meaningful variable names

### Code Style
- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons at end of statements
- Use arrow functions for callbacks
- Keep functions small and focused

### File Organization
- One component per file
- Group related files in folders
- Use index files for exports
- Keep file names descriptive

### Comments
- Add JSDoc comments for functions
- Explain complex logic
- Keep comments up to date
- Remove commented-out code

## Testing Guidelines

### Manual Testing
- Test all user flows
- Check responsive design
- Verify error handling
- Test edge cases

### What to Test
- User authentication
- Syllabus generation
- Test creation and submission
- Progress tracking
- Analytics display
- Navigation between pages

## Documentation

- Update README.md for new features
- Add API documentation for new endpoints
- Update inline code comments
- Create examples for complex features

## Questions?

- Open an issue for questions
- Join our community discussions
- Email: support@prepwise.ai

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to Prepwise AI! 🎉
