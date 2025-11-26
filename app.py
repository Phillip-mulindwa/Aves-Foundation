"""
Aves Foundation - Web Application
Flask-based web interface for the Aves Foundation platform.
"""

import os
from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
from functools import wraps

# Import existing modules
import sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from modules.user_module import (
    register_user, login_user, view_profile, update_profile,
    delete_profile, get_user_statistics
)
from modules.learning_module import (
    list_courses, view_course_details, enroll_in_course,
    update_learning_progress, get_user_enrollments, recommend_courses,
    get_course_statistics
)
from modules.certification_module import (
    list_certification_partners, view_certification_requirements,
    match_user_to_certifications, save_certification_attempt,
    get_user_certification_attempts, get_certification_statistics
)

app = Flask(__name__)
app.secret_key = 'aves-foundation-secret-key-change-in-production'  # Change this in production!


def login_required(f):
    """Decorator to require login for certain routes."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please login to access this page.', 'warning')
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated_function


def admin_required(f):
    """Decorator to require admin role for certain routes."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please login to access this page.', 'warning')
            return redirect(url_for('login'))
        if session.get('user_role') != 'admin':
            flash('Admin access required.', 'danger')
            return redirect(url_for('dashboard'))
        return f(*args, **kwargs)
    return decorated_function


@app.route('/')
def index():
    """Landing page."""
    # Get some statistics for the landing page
    user_stats = get_user_statistics()
    course_stats = get_course_statistics()
    cert_stats = get_certification_statistics()
    
    return render_template('index.html',
                         user_stats=user_stats,
                         course_stats=course_stats,
                         cert_stats=cert_stats,
                         logged_in='user_id' in session)


@app.route('/login', methods=['GET', 'POST'])
def login():
    """User login page."""
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')
        
        user, message = login_user(username, password)
        if user:
            session['user_id'] = user['id']
            session['username'] = user['username']
            session['user_role'] = user.get('role', 'learner')
            session['full_name'] = user.get('full_name', '')
            flash(message, 'success')
            return redirect(url_for('dashboard'))
        else:
            flash(message, 'danger')
    
    return render_template('login.html')


@app.route('/register', methods=['GET', 'POST'])
def register():
    """User registration page."""
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        full_name = request.form.get('full_name', '').strip()
        phone = request.form.get('phone', '').strip()
        country = request.form.get('country', '').strip()
        
        # Check if admin creation is allowed
        role = 'learner'
        stats = get_user_statistics()
        if stats.get('admin_count', 0) == 0 and request.form.get('create_admin') == 'on':
            role = 'admin'
        
        success, message = register_user(username, email, password, full_name, role, phone, country)
        if success:
            flash(message, 'success')
            return redirect(url_for('login'))
        else:
            flash(message, 'danger')
    
    return render_template('register.html')


@app.route('/logout')
def logout():
    """User logout."""
    session.clear()
    flash('You have been logged out successfully.', 'info')
    return redirect(url_for('index'))


@app.route('/dashboard')
@login_required
def dashboard():
    """User dashboard."""
    user, _ = view_profile(session['user_id'])
    enrollments = get_user_enrollments(session['user_id'])
    cert_attempts = get_user_certification_attempts(session['user_id'])
    recommendations = recommend_courses(session['user_id'])
    
    return render_template('dashboard.html',
                         user=user,
                         enrollments=enrollments,
                         cert_attempts=cert_attempts,
                         recommendations=recommendations)


@app.route('/profile')
@login_required
def profile():
    """User profile page."""
    user, _ = view_profile(session['user_id'])
    return render_template('profile.html', user=user)


@app.route('/profile/update', methods=['POST'])
@login_required
def update_profile_route():
    """Update user profile."""
    updates = {
        'full_name': request.form.get('full_name', '').strip(),
        'phone': request.form.get('phone', '').strip(),
        'country': request.form.get('country', '').strip()
    }
    
    success, message = update_profile(session['user_id'], updates)
    if success:
        flash(message, 'success')
        # Update session
        user, _ = view_profile(session['user_id'])
        session['full_name'] = user.get('full_name', '')
    else:
        flash(message, 'danger')
    
    return redirect(url_for('profile'))


@app.route('/profile/delete', methods=['POST'])
@login_required
def delete_profile_route():
    """Delete user account."""
    password = request.form.get('password', '')
    confirm = request.form.get('confirm', '')
    
    if confirm != 'DELETE':
        flash('Account deletion cancelled. Please type DELETE to confirm.', 'warning')
        return redirect(url_for('profile'))
    
    success, message = delete_profile(session['user_id'], password)
    if success:
        flash(message, 'success')
        session.clear()
        return redirect(url_for('index'))
    else:
        flash(message, 'danger')
        return redirect(url_for('profile'))


@app.route('/courses')
def courses():
    """Browse all courses."""
    courses_list = list_courses()
    return render_template('courses.html', courses=courses_list, logged_in='user_id' in session)


@app.route('/courses/<int:course_id>')
def course_detail(course_id):
    """View course details."""
    course, message = view_course_details(course_id)
    if not course:
        flash(message, 'danger')
        return redirect(url_for('courses'))
    
    # Check if user is enrolled
    enrolled = False
    enrollment = None
    if 'user_id' in session:
        enrollments = get_user_enrollments(session['user_id'])
        for e in enrollments:
            if e.get('course_id') == course_id:
                enrolled = True
                enrollment = e
                break
    
    return render_template('course_detail.html', course=course, enrolled=enrolled, enrollment=enrollment, logged_in='user_id' in session)


@app.route('/courses/<int:course_id>/enroll', methods=['POST'])
@login_required
def enroll_course(course_id):
    """Enroll in a course."""
    success, message = enroll_in_course(session['user_id'], course_id)
    if success:
        flash(message, 'success')
    else:
        flash(message, 'danger')
    return redirect(url_for('course_detail', course_id=course_id))


@app.route('/courses/<int:course_id>/progress', methods=['POST'])
@login_required
def update_progress(course_id):
    """Update course progress."""
    try:
        progress = int(request.form.get('progress', 0))
        success, message = update_learning_progress(session['user_id'], course_id, progress)
        if success:
            flash(message, 'success')
        else:
            flash(message, 'danger')
    except ValueError:
        flash('Invalid progress value.', 'danger')
    
    return redirect(url_for('course_detail', course_id=course_id))


@app.route('/my-courses')
@login_required
def my_courses():
    """View user's enrolled courses."""
    enrollments = get_user_enrollments(session['user_id'])
    return render_template('my_courses.html', enrollments=enrollments)


@app.route('/certifications')
def certifications():
    """Browse certifications."""
    certs = list_certification_partners()
    return render_template('certifications.html', certifications=certs, logged_in='user_id' in session)


@app.route('/certifications/<int:cert_id>')
def certification_detail(cert_id):
    """View certification details."""
    cert, message = view_certification_requirements(cert_id)
    if not cert:
        flash(message, 'danger')
        return redirect(url_for('certifications'))
    
    return render_template('certification_detail.html', certification=cert)


@app.route('/my-certifications')
@login_required
def my_certifications():
    """View user's certification matches and attempts."""
    matches = match_user_to_certifications(session['user_id'])
    attempts = get_user_certification_attempts(session['user_id'])
    return render_template('my_certifications.html', matches=matches, attempts=attempts)


@app.route('/certifications/<int:cert_id>/attempt', methods=['POST'])
@login_required
def record_cert_attempt(cert_id):
    """Record a certification attempt."""
    status = request.form.get('status', 'pending').lower()
    notes = request.form.get('notes', '').strip()
    
    success, message = save_certification_attempt(session['user_id'], cert_id, status, notes)
    if success:
        flash(message, 'success')
    else:
        flash(message, 'danger')
    
    return redirect(url_for('certification_detail', cert_id=cert_id))


@app.route('/analytics')
@login_required
def analytics():
    """Platform analytics (admin only for now, but can be made public)."""
    user_stats = get_user_statistics()
    course_stats = get_course_statistics()
    cert_stats = get_certification_statistics()
    
    return render_template('analytics.html',
                         user_stats=user_stats,
                         course_stats=course_stats,
                         cert_stats=cert_stats,
                         is_admin=session.get('user_role') == 'admin')


if __name__ == '__main__':
    # Ensure directories exist
    os.makedirs('templates', exist_ok=True)
    os.makedirs('static/css', exist_ok=True)
    os.makedirs('static/js', exist_ok=True)
    
    # Run the application
    app.run(debug=True, host='0.0.0.0', port=5000)

