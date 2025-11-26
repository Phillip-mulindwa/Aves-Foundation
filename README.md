# Aves Foundation

A comprehensive platform designed to empower local aviation talent in Africa by helping learners access aviation skills, training materials, and certification opportunities.

## Project Overview

Aves Foundation is a menu-driven Python application that provides a complete learning management system for aviation education. The platform enables users to:

- **Register and manage user accounts** with role-based access (admin/learner)
- **Browse and enroll in aviation courses** covering fundamentals to advanced topics
- **Track learning progress** and receive personalized course recommendations
- **Explore certification opportunities** with partner organizations
- **Match certifications** based on completed courses and skills
- **Record certification attempts** and track progress

## Project Structure

```
Aves-Foundation-1/
│
├── main.py                 # Main application entry point with menu-driven interface
│
├── data/                   # JSON data storage
│   ├── users.json         # User accounts and profiles
│   ├── courses.json       # Course catalog
│   └── certifications.json # Certification partners and requirements
│
├── modules/                # Core functionality modules
│   ├── user_module.py     # User management (registration, login, profile)
│   ├── learning_module.py # Course management and learning tracking
│   └── certification_module.py # Certification management and matching
│
├── utils/                  # Utility functions
│   ├── storage.py         # JSON file operations (read, write, append)
│   └── validation.py      # Input validation (email, password, etc.)
│
└── logs/                   # Application logs
    └── user_logs.txt      # Time-stamped user activity logs
```

## Architecture

### Design Principles

1. **Modular Architecture**: The codebase is organized into separate modules for user management, learning, and certifications, making it easy to maintain and extend.

2. **JSON-Based Storage**: All data is stored in JSON files, making it easy to inspect, backup, and migrate to a database in the future.

3. **Separation of Concerns**: 
   - **Storage utilities** handle all file I/O operations
   - **Validation utilities** handle all input validation
   - **Business logic** is contained in module files
   - **User interface** is handled in main.py

4. **Error Handling**: Comprehensive error handling throughout the application prevents crashes and provides meaningful error messages.

5. **Logging**: All user activities are logged with timestamps for audit and analytics purposes.

### Key Components

#### 1. User Module (`modules/user_module.py`)
- **Registration**: Creates new user accounts with validation
- **Authentication**: Secure login with password hashing (SHA-256)
- **Profile Management**: View, update, and delete user profiles
- **Role System**: Distinguishes between admin and learner roles
- **Duplicate Prevention**: Checks for existing usernames and emails

#### 2. Learning Module (`modules/learning_module.py`)
- **Course Catalog**: Browse all available courses
- **Enrollment**: Enroll in courses and track enrollment status
- **Progress Tracking**: Update and monitor learning progress (0-100%)
- **Recommendations**: AI-like course recommendations based on user profile
- **Statistics**: Track total enrollments and completions

#### 3. Certification Module (`modules/certification_module.py`)
- **Partner Listings**: View all certification partners and offerings
- **Requirements**: Detailed certification requirements and prerequisites
- **Matching Algorithm**: Matches users to suitable certifications based on completed courses
- **Attempt Tracking**: Record and track certification attempts
- **API-Ready Structure**: Designed for future integration with external APIs

#### 4. Storage Utilities (`utils/storage.py`)
- **Safe JSON Operations**: Read, write, and append with error handling
- **Data Integrity**: Handles corrupted files gracefully
- **Atomic Updates**: Update and delete specific items in JSON arrays

#### 5. Validation Utilities (`utils/validation.py`)
- **Email Validation**: RFC-compliant email format checking
- **Password Strength**: Enforces strong password requirements
- **Input Sanitization**: Cleans and validates user input
- **Menu Validation**: Validates menu choices and numeric ranges

## Installation and Setup

### Prerequisites

- Python 3.7 or higher
- Flask (for web application) - will be installed automatically

### Installation Steps

#### Option 1: Web Application (Recommended)

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the web application**:
   ```bash
   python app.py
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:5000
   ```

The web application provides a beautiful, modern interface with a landing page, dashboard, and all features accessible through your browser.

#### Option 2: Command-Line Interface

1. **Run the CLI application**:
   ```bash
   python main.py
   ```

The CLI version provides a menu-driven interface in your terminal.

**Note**: Both applications use the same data files, so you can switch between them seamlessly!

## Usage Guide

### Web Application Usage

1. **Start the web server**: Run `python app.py`

2. **Access the application**: Open `http://localhost:5000` in your browser

3. **Landing Page**: You'll see a beautiful landing page with:
   - Platform statistics
   - Feature highlights
   - Call-to-action buttons

4. **Register or Login**:
   - Click "Sign Up" to create a new account
   - Or use the default admin account:
     - Username: `admin`
     - Password: `password`
     - **⚠️ Change this password immediately in production!**

5. **Navigate the platform**:
   - **Dashboard**: View your courses, progress, and recommendations
   - **Courses**: Browse and enroll in aviation courses
   - **Certifications**: Explore certification opportunities
   - **Profile**: Manage your account settings

### CLI Application Usage

1. **Start the CLI**: Run `python main.py`

2. **Use the menu system** to navigate through all features

3. **Default Admin Account** (same as web):
   - Username: `admin`
   - Password: `password`

### Main Menu Options

1. **User Management**: Register, login, view/update/delete profiles
2. **Learning & Courses**: Browse courses, enroll, track progress, get recommendations
3. **Certifications**: View partners, requirements, match certifications, record attempts
4. **View Analytics**: Platform-wide statistics
5. **Login/Logout**: Authenticate or sign out

### Example Workflow

1. **Register a new user**:
   - Main Menu → User Management → Register New User
   - Fill in username, email, password, full name, etc.

2. **Login**:
   - Main Menu → User Management → Login
   - Enter username/email and password

3. **Browse courses**:
   - Main Menu → Learning & Courses → Browse All Courses
   - View available courses and their details

4. **Enroll in a course**:
   - Learning & Courses → Enroll in a Course
   - Enter the course ID

5. **Update progress**:
   - Learning & Courses → Update Course Progress
   - Enter course ID and progress percentage (0-100)

6. **Find matching certifications**:
   - Certifications → Find Matching Certifications
   - View certifications matched to your completed courses

## Data Files

### users.json
Stores all user accounts with:
- Authentication credentials (hashed passwords)
- Profile information
- Enrolled courses and progress
- Certification attempts

### courses.json
Contains the course catalog with:
- Course details (title, description, instructor)
- Duration, difficulty, category
- Skills covered
- Pricing information

### certifications.json
Stores certification information:
- Partner organizations
- Certification requirements
- Required courses
- Cost and validity information

## Security Features

1. **Password Hashing**: All passwords are hashed using SHA-256 before storage
2. **Input Validation**: All user inputs are validated and sanitized
3. **Error Handling**: Prevents information leakage through error messages
4. **Activity Logging**: All user actions are logged for audit purposes

## Analytics and Logging

### User Activity Logs
All user activities are logged to `logs/user_logs.txt` with:
- Timestamp
- User information
- Activity description

### Platform Statistics
The analytics feature provides:
- Total users (admins and learners)
- Total courses and enrollments
- Certification statistics (attempts, passes, failures)

## Default Data

The system comes pre-loaded with:

- **1 Admin User**: `admin` / `password` (change immediately!)
- **6 Courses**: From fundamentals to advanced pilot training
- **5 Certifications**: Including PPL, CPL, AME, ATC, and Safety Inspector

## Future Upgrade Suggestions

### 1. Database Migration
**Current**: JSON file storage  
**Upgrade**: Migrate to a proper database (PostgreSQL, MySQL, or MongoDB)

**Benefits**:
- Better performance for large datasets
- ACID transactions
- Advanced querying capabilities
- Better data integrity

**Implementation**:
- Replace `utils/storage.py` with database connection utilities
- Use an ORM like SQLAlchemy or Django ORM
- Migrate existing JSON data to database schema

### 2. API Integration
**Current**: Local JSON storage  
**Upgrade**: Integrate with external APIs

**Potential APIs**:
- Aviation course providers (Coursera, Udemy aviation courses)
- Certification bodies (ICAO, FAA, EASA)
- Payment gateways (Stripe, PayPal)
- Email services (SendGrid, AWS SES)

**Implementation**:
- Use `requests` library for HTTP calls
- Implement API client classes in `modules/`
- Add error handling and retry logic
- Cache API responses locally

### 3. Web Dashboard
**Current**: Command-line interface  
**Upgrade**: Build a web application

**Technology Stack Options**:
- **Flask/Django**: Python web frameworks
- **React/Vue**: Frontend frameworks
- **RESTful API**: Backend API for frontend consumption

**Features to Add**:
- Interactive course player
- Progress visualization (charts and graphs)
- Real-time notifications
- Discussion forums
- Video streaming integration

### 4. Mobile Application
**Current**: Desktop-only  
**Upgrade**: Native or cross-platform mobile app

**Options**:
- **React Native**: Cross-platform (iOS and Android)
- **Flutter**: Google's cross-platform framework
- **Native**: Swift (iOS) or Kotlin (Android)

**Features**:
- Offline course access
- Push notifications
- Mobile-optimized UI
- Camera integration for certification document uploads

### 5. Enhanced Features

#### Learning Enhancements:
- **Video Integration**: Embed video lessons
- **Quizzes and Assessments**: Interactive quizzes with scoring
- **Discussion Forums**: Community learning and Q&A
- **Gamification**: Badges, points, leaderboards
- **Learning Paths**: Structured curriculum progression

#### Certification Enhancements:
- **Document Upload**: Upload certification documents
- **Verification System**: Verify certification authenticity
- **Expiry Tracking**: Automatic notifications for expiring certifications
- **Renewal Process**: Streamlined renewal workflows

#### User Experience:
- **Search Functionality**: Search courses, certifications, users
- **Filtering and Sorting**: Advanced filtering options
- **Export Data**: Export progress reports as PDF
- **Multi-language Support**: Support for multiple African languages
- **Accessibility**: Screen reader support, keyboard navigation

### 6. Advanced Analytics
- **Learning Analytics**: Track learning patterns and effectiveness
- **Predictive Analytics**: Predict course completion likelihood
- **Recommendation Engine**: ML-based course recommendations
- **Dashboard Visualizations**: Charts, graphs, heatmaps

### 7. Payment Integration
- **Course Payments**: Pay for premium courses
- **Certification Fees**: Process certification payments
- **Subscription Model**: Monthly/yearly subscription plans
- **Payment History**: Track all transactions

### 8. Communication Features
- **Email Notifications**: Course reminders, certification updates
- **In-app Messaging**: Direct messaging between users and instructors
- **Announcements**: System-wide announcements
- **Newsletter**: Regular updates and tips

## Development Guidelines

### Code Style
- Follow PEP 8 Python style guide
- Use descriptive variable and function names
- Add comments for complex logic
- Keep functions focused and single-purpose

### Adding New Features
1. Create new functions in appropriate module files
2. Add menu options in `main.py`
3. Update data structures in JSON files if needed
4. Add validation in `utils/validation.py` if required
5. Update logging calls for new activities

### Testing
Consider adding:
- Unit tests for each module
- Integration tests for workflows
- User acceptance testing
- Performance testing for large datasets

## Troubleshooting

### Common Issues

1. **"File not found" errors**:
   - Ensure you're running `main.py` from the project root directory
   - Check that all folders (data, logs, modules, utils) exist

2. **JSON decode errors**:
   - Check if JSON files are corrupted
   - Restore from backup or reinitialize files

3. **Import errors**:
   - Ensure Python path includes project root
   - Verify all module files are present

4. **Permission errors**:
   - Check file/folder permissions
   - Ensure write access to data and logs folders

## Contributing

When contributing to this project:

1. Follow the existing code structure
2. Add comments for new functions
3. Update this README if adding major features
4. Test thoroughly before submitting
5. Maintain backward compatibility with existing data

## License

This project is designed for educational and development purposes.

## Contact and Support

For questions, issues, or contributions, please refer to the project repository.

---

**Aves Foundation** - Empowering Aviation Talent in Africa  
*Built with Python for scalable, maintainable code*

