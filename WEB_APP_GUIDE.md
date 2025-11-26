# Aves Foundation - Web Application Guide

## Quick Start

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Run the Web Application
```bash
python app.py
```

### 3. Open in Browser
Navigate to: **http://localhost:5000**

## Features

### Landing Page
- Beautiful hero section with call-to-action
- Platform statistics display
- Feature highlights
- Responsive design

### User Authentication
- **Registration**: Create new accounts with validation
- **Login**: Secure authentication with session management
- **Profile Management**: Update profile information
- **Account Deletion**: Secure account removal

### Course Management
- **Browse Courses**: View all available courses in a grid layout
- **Course Details**: Detailed course information with enrollment options
- **Enrollment**: One-click course enrollment
- **Progress Tracking**: Update and visualize learning progress with progress bars
- **My Courses**: View all enrolled courses with progress

### Certification Features
- **Browse Certifications**: View all certification partners
- **Certification Details**: Requirements and information
- **Matching**: Get certifications matched to your profile based on completed courses
- **Attempt Tracking**: Record and track certification attempts

### Dashboard
- Quick statistics overview
- Enrolled courses with progress
- Course recommendations
- Quick action buttons

### Analytics
- User statistics
- Course enrollment metrics
- Certification attempt statistics

## Web Application Structure

```
app.py                 # Flask application with all routes
templates/             # HTML templates
  ├── base.html       # Base template with navigation
  ├── index.html      # Landing page
  ├── login.html      # Login page
  ├── register.html   # Registration page
  ├── dashboard.html  # User dashboard
  ├── courses.html    # Course listing
  ├── course_detail.html  # Individual course page
  ├── certifications.html # Certification listing
  ├── certification_detail.html # Individual certification page
  ├── my_certifications.html # User's certifications
  ├── profile.html    # User profile
  └── analytics.html  # Platform analytics
static/
  └── css/
      └── style.css   # Modern, responsive CSS
```

## Key Routes

- `/` - Landing page
- `/login` - User login
- `/register` - User registration
- `/dashboard` - User dashboard (requires login)
- `/courses` - Browse all courses
- `/courses/<id>` - Course details
- `/my-courses` - User's enrolled courses
- `/certifications` - Browse certifications
- `/certifications/<id>` - Certification details
- `/my-certifications` - User's certification matches
- `/profile` - User profile management
- `/analytics` - Platform statistics

## Session Management

The web application uses Flask sessions to manage user authentication:
- Sessions are stored server-side
- User ID, username, role, and full name are stored in session
- Protected routes use `@login_required` decorator
- Admin routes use `@admin_required` decorator

## Styling

The application uses modern CSS with:
- CSS Variables for theming
- Responsive design (mobile-friendly)
- Modern color scheme (blue primary)
- Smooth transitions and hover effects
- Card-based layouts
- Progress bars and badges

## Security Features

- Password hashing (SHA-256)
- Session-based authentication
- Input validation and sanitization
- CSRF protection (Flask default)
- Secure password requirements

## Running in Production

For production deployment:

1. **Change the secret key** in `app.py`:
   ```python
   app.secret_key = 'your-secret-key-here'
   ```

2. **Disable debug mode**:
   ```python
   app.run(debug=False, host='0.0.0.0', port=5000)
   ```

3. **Use a production WSGI server**:
   - Gunicorn (Linux/Mac)
   - Waitress (Windows)
   - uWSGI

4. **Set up environment variables** for sensitive data

5. **Use HTTPS** with SSL certificates

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, change it in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=8080)
```

### Module Not Found
Make sure you've installed Flask:
```bash
pip install -r requirements.txt
```

### Template Not Found
Ensure the `templates/` folder exists and contains all HTML files.

### Static Files Not Loading
Check that the `static/css/` folder exists and `style.css` is present.

## Differences from CLI Version

- **Interface**: Web browser vs. terminal
- **Navigation**: Click-based vs. menu selection
- **Visualization**: Progress bars, cards, badges vs. text output
- **User Experience**: Modern UI/UX vs. command-line interface
- **Accessibility**: Can be accessed from any device with a browser

Both versions use the same data files and modules, so data is shared between them!


