"""
Aves Foundation - Main Application
A platform designed to empower local aviation talent in Africa by helping learners
access aviation skills, training material, and certification opportunities.

This is the main entry point for the menu-driven application.
"""

import os
import sys
from datetime import datetime
from typing import Optional

# Add project root to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import modules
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
from utils.validation import (
    validate_menu_choice, clean_input, validate_non_empty
)


# Global variable to store current logged-in user
current_user: Optional[dict] = None

# Log file path
LOG_FILE = os.path.join(os.path.dirname(__file__), 'logs', 'user_logs.txt')


def log_activity(activity: str, user_id: Optional[int] = None, username: Optional[str] = None):
    """
    Log user activity with timestamp.
    
    Args:
        activity (str): Description of the activity
        user_id (Optional[int]): User ID if available
        username (Optional[str]): Username if available
    """
    try:
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        user_info = f"User: {username} (ID: {user_id})" if user_id else "Guest"
        log_entry = f"[{timestamp}] {user_info} - {activity}\n"
        
        with open(LOG_FILE, 'a', encoding='utf-8') as f:
            f.write(log_entry)
    except Exception as e:
        # Silently fail logging to prevent crashes
        pass


def print_header(title: str):
    """Print a formatted header."""
    print("\n" + "=" * 60)
    print(f"  {title}")
    print("=" * 60)


def print_separator():
    """Print a separator line."""
    print("-" * 60)


def clear_screen():
    """Clear the console screen (cross-platform)."""
    os.system('cls' if os.name == 'nt' else 'clear')


def wait_for_enter():
    """Wait for user to press Enter."""
    input("\nPress Enter to continue...")


def display_main_menu():
    """Display the main menu options."""
    print_header("AVES FOUNDATION - Main Menu")
    print("1. User Management")
    print("2. Learning & Courses")
    print("3. Certifications")
    print("4. View Analytics")
    print("5. Logout" if current_user else "5. Login")
    print("0. Exit")
    print_separator()


def display_user_menu():
    """Display the user management menu."""
    print_header("User Management")
    print("1. Register New User")
    print("2. Login")
    print("3. View My Profile")
    print("4. Update My Profile")
    print("5. Delete My Account")
    print("0. Back to Main Menu")
    print_separator()


def display_learning_menu():
    """Display the learning and courses menu."""
    print_header("Learning & Courses")
    print("1. Browse All Courses")
    print("2. View Course Details")
    print("3. Enroll in a Course")
    print("4. View My Enrollments")
    print("5. Update Course Progress")
    print("6. Get Course Recommendations")
    print("0. Back to Main Menu")
    print_separator()


def display_certification_menu():
    """Display the certifications menu."""
    print_header("Certifications")
    print("1. View Certification Partners")
    print("2. View Certification Requirements")
    print("3. Find Matching Certifications")
    print("4. Record Certification Attempt")
    print("5. View My Certification Attempts")
    print("0. Back to Main Menu")
    print_separator()


def handle_user_registration():
    """Handle user registration process."""
    print_header("User Registration")
    
    try:
        username = clean_input(input("Enter username: "))
        if not username:
            print("Error: Username cannot be empty.")
            wait_for_enter()
            return
        
        email = clean_input(input("Enter email: "))
        password = input("Enter password: ")
        full_name = clean_input(input("Enter full name: "))
        phone = clean_input(input("Enter phone (optional): ") or "")
        country = clean_input(input("Enter country (optional): ") or "")
        
        # Ask for role (only allow admin creation if no admin exists)
        role = "learner"
        stats = get_user_statistics()
        if stats.get('admin_count', 0) == 0:
            role_choice = input("Create admin account? (y/n): ").lower()
            if role_choice == 'y':
                role = "admin"
        
        success, message = register_user(username, email, password, full_name, role, phone, country)
        print(f"\n{message}")
        
        if success:
            log_activity(f"Registered new user: {username}", username=username)
        
        wait_for_enter()
    except KeyboardInterrupt:
        print("\n\nRegistration cancelled.")
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_login():
    """Handle user login process."""
    global current_user
    
    print_header("User Login")
    
    try:
        username = clean_input(input("Enter username or email: "))
        password = input("Enter password: ")
        
        user, message = login_user(username, password)
        print(f"\n{message}")
        
        if user:
            current_user = user
            log_activity(f"Logged in", user_id=user.get('id'), username=user.get('username'))
        
        wait_for_enter()
    except KeyboardInterrupt:
        print("\n\nLogin cancelled.")
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_view_profile():
    """Handle viewing user profile."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("My Profile")
    
    try:
        user, message = view_profile(current_user['id'])
        if user:
            print(f"\nUser ID: {user.get('id')}")
            print(f"Username: {user.get('username')}")
            print(f"Email: {user.get('email')}")
            print(f"Full Name: {user.get('full_name')}")
            print(f"Role: {user.get('role', 'learner').upper()}")
            print(f"Phone: {user.get('phone', 'Not provided')}")
            print(f"Country: {user.get('country', 'Not provided')}")
            print(f"Created: {user.get('created_at', 'Unknown')}")
            print(f"Last Login: {user.get('last_login', 'Never')}")
            
            enrollments = user.get('enrolled_courses', [])
            print(f"\nEnrolled Courses: {len(enrollments)}")
            cert_attempts = user.get('certification_attempts', [])
            print(f"Certification Attempts: {len(cert_attempts)}")
            
            log_activity("Viewed profile", user_id=current_user['id'], username=current_user.get('username'))
        else:
            print(f"\n{message}")
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_update_profile():
    """Handle updating user profile."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Update Profile")
    
    try:
        updates = {}
        
        print("\nLeave blank to skip a field.")
        new_name = clean_input(input("Enter new full name: "))
        if new_name:
            updates['full_name'] = new_name
        
        new_phone = clean_input(input("Enter new phone: "))
        if new_phone:
            updates['phone'] = new_phone
        
        new_country = clean_input(input("Enter new country: "))
        if new_country:
            updates['country'] = new_country
        
        if updates:
            success, message = update_profile(current_user['id'], updates)
            print(f"\n{message}")
            if success:
                # Refresh current user data
                user, _ = view_profile(current_user['id'])
                if user:
                    current_user = user
                log_activity("Updated profile", user_id=current_user['id'], username=current_user.get('username'))
        else:
            print("\nNo changes made.")
        
        wait_for_enter()
    except KeyboardInterrupt:
        print("\n\nUpdate cancelled.")
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_delete_account():
    """Handle account deletion."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Delete Account")
    print("\nWARNING: This action cannot be undone!")
    
    try:
        confirm = input("Type 'DELETE' to confirm: ")
        if confirm != 'DELETE':
            print("\nAccount deletion cancelled.")
            wait_for_enter()
            return
        
        password = input("Enter your password to confirm: ")
        success, message = delete_profile(current_user['id'], password)
        print(f"\n{message}")
        
        if success:
            log_activity("Deleted account", user_id=current_user['id'], username=current_user.get('username'))
            current_user = None
        
        wait_for_enter()
    except KeyboardInterrupt:
        print("\n\nDeletion cancelled.")
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_browse_courses():
    """Handle browsing all courses."""
    print_header("Available Courses")
    
    try:
        courses = list_courses()
        if not courses:
            print("\nNo courses available at the moment.")
        else:
            print(f"\nTotal Courses: {len(courses)}\n")
            for course in courses:
                print(f"ID: {course.get('id')}")
                print(f"Title: {course.get('title')}")
                print(f"Instructor: {course.get('instructor')}")
                print(f"Duration: {course.get('duration_hours')} hours")
                print(f"Difficulty: {course.get('difficulty', 'N/A').upper()}")
                print(f"Category: {course.get('category')}")
                print(f"Price: ${course.get('price', 0)}")
                print_separator()
        
        if current_user:
            log_activity("Browsed courses", user_id=current_user['id'], username=current_user.get('username'))
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_view_course_details():
    """Handle viewing course details."""
    print_header("Course Details")
    
    try:
        course_id_input = input("Enter course ID: ")
        if not course_id_input.isdigit():
            print("\nError: Invalid course ID.")
            wait_for_enter()
            return
        
        course_id = int(course_id_input)
        course, message = view_course_details(course_id)
        
        if course:
            print(f"\nCourse ID: {course.get('id')}")
            print(f"Title: {course.get('title')}")
            print(f"Description: {course.get('description')}")
            print(f"Instructor: {course.get('instructor')}")
            print(f"Duration: {course.get('duration_hours')} hours")
            print(f"Difficulty: {course.get('difficulty', 'N/A').upper()}")
            print(f"Category: {course.get('category')}")
            print(f"Price: ${course.get('price', 0)}")
            print(f"\nSkills Covered:")
            for skill in course.get('skills_covered', []):
                print(f"  - {skill}")
            
            if current_user:
                log_activity(f"Viewed course details: {course.get('title')}", 
                           user_id=current_user['id'], username=current_user.get('username'))
        else:
            print(f"\n{message}")
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_enroll_course():
    """Handle course enrollment."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Enroll in Course")
    
    try:
        course_id_input = input("Enter course ID to enroll: ")
        if not course_id_input.isdigit():
            print("\nError: Invalid course ID.")
            wait_for_enter()
            return
        
        course_id = int(course_id_input)
        success, message = enroll_in_course(current_user['id'], course_id)
        print(f"\n{message}")
        
        if success:
            log_activity(f"Enrolled in course ID: {course_id}", 
                       user_id=current_user['id'], username=current_user.get('username'))
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_view_enrollments():
    """Handle viewing user enrollments."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("My Enrollments")
    
    try:
        enrollments = get_user_enrollments(current_user['id'])
        if not enrollments:
            print("\nYou are not enrolled in any courses yet.")
        else:
            print(f"\nTotal Enrollments: {len(enrollments)}\n")
            for enrollment in enrollments:
                print(f"Course: {enrollment.get('course_name')}")
                print(f"Course ID: {enrollment.get('course_id')}")
                print(f"Progress: {enrollment.get('progress', 0)}%")
                print(f"Status: {'Completed' if enrollment.get('completed') else 'In Progress'}")
                print(f"Enrolled: {enrollment.get('enrolled_at', 'Unknown')}")
                if enrollment.get('completed_at'):
                    print(f"Completed: {enrollment.get('completed_at')}")
                print_separator()
        
        log_activity("Viewed enrollments", user_id=current_user['id'], username=current_user.get('username'))
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_update_progress():
    """Handle updating course progress."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Update Course Progress")
    
    try:
        course_id_input = input("Enter course ID: ")
        if not course_id_input.isdigit():
            print("\nError: Invalid course ID.")
            wait_for_enter()
            return
        
        progress_input = input("Enter progress percentage (0-100): ")
        if not progress_input.isdigit():
            print("\nError: Progress must be a number.")
            wait_for_enter()
            return
        
        course_id = int(course_id_input)
        progress = int(progress_input)
        
        success, message = update_learning_progress(current_user['id'], course_id, progress)
        print(f"\n{message}")
        
        if success:
            log_activity(f"Updated progress for course ID {course_id} to {progress}%", 
                       user_id=current_user['id'], username=current_user.get('username'))
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_recommendations():
    """Handle course recommendations."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Course Recommendations")
    
    try:
        recommendations = recommend_courses(current_user['id'])
        if not recommendations:
            print("\nNo recommendations available at the moment.")
        else:
            print(f"\nRecommended Courses for You:\n")
            for course in recommendations:
                print(f"ID: {course.get('id')}")
                print(f"Title: {course.get('title')}")
                print(f"Difficulty: {course.get('difficulty', 'N/A').upper()}")
                print(f"Category: {course.get('category')}")
                print_separator()
        
        log_activity("Viewed course recommendations", 
                   user_id=current_user['id'], username=current_user.get('username'))
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_view_certifications():
    """Handle viewing certification partners."""
    print_header("Certification Partners")
    
    try:
        certifications = list_certification_partners()
        if not certifications:
            print("\nNo certifications available at the moment.")
        else:
            print(f"\nTotal Certifications: {len(certifications)}\n")
            for cert in certifications:
                print(f"ID: {cert.get('id')}")
                print(f"Name: {cert.get('name')}")
                print(f"Partner: {cert.get('partner')}")
                print(f"Cost: ${cert.get('cost', 0)}")
                print(f"Validity: {cert.get('validity_years')} years")
                print_separator()
        
        if current_user:
            log_activity("Viewed certifications", user_id=current_user['id'], username=current_user.get('username'))
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_view_cert_requirements():
    """Handle viewing certification requirements."""
    print_header("Certification Requirements")
    
    try:
        cert_id_input = input("Enter certification ID: ")
        if not cert_id_input.isdigit():
            print("\nError: Invalid certification ID.")
            wait_for_enter()
            return
        
        cert_id = int(cert_id_input)
        cert, message = view_certification_requirements(cert_id)
        
        if cert:
            print(f"\nCertification: {cert.get('name')}")
            print(f"Partner: {cert.get('partner')}")
            print(f"Description: {cert.get('description')}")
            print(f"Cost: ${cert.get('cost', 0)}")
            print(f"Validity: {cert.get('validity_years')} years")
            print(f"\nRequirements:")
            for req in cert.get('requirements', []):
                print(f"  - {req}")
            
            if current_user:
                log_activity(f"Viewed certification requirements: {cert.get('name')}", 
                           user_id=current_user['id'], username=current_user.get('username'))
        else:
            print(f"\n{message}")
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_match_certifications():
    """Handle matching user to certifications."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Matching Certifications")
    
    try:
        matches = match_user_to_certifications(current_user['id'])
        if not matches:
            print("\nNo matching certifications found.")
        else:
            print(f"\nCertifications Matched to Your Profile:\n")
            for match in matches:
                print(f"ID: {match.get('id')}")
                print(f"Name: {match.get('name')}")
                print(f"Partner: {match.get('partner')}")
                print(f"Match Score: {match.get('match_score', 0)}%")
                print(f"Eligible: {'Yes' if match.get('eligible') else 'No'}")
                print_separator()
        
        log_activity("Viewed certification matches", 
                   user_id=current_user['id'], username=current_user.get('username'))
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_save_cert_attempt():
    """Handle saving certification attempt."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("Record Certification Attempt")
    
    try:
        cert_id_input = input("Enter certification ID: ")
        if not cert_id_input.isdigit():
            print("\nError: Invalid certification ID.")
            wait_for_enter()
            return
        
        cert_id = int(cert_id_input)
        
        print("\nStatus options: pending, in_progress, passed, failed")
        status = clean_input(input("Enter status: ").lower())
        if status not in ['pending', 'in_progress', 'passed', 'failed']:
            print("\nError: Invalid status.")
            wait_for_enter()
            return
        
        notes = clean_input(input("Enter notes (optional): ") or "")
        
        success, message = save_certification_attempt(current_user['id'], cert_id, status, notes)
        print(f"\n{message}")
        
        if success:
            log_activity(f"Recorded certification attempt: ID {cert_id}, Status: {status}", 
                       user_id=current_user['id'], username=current_user.get('username'))
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_view_cert_attempts():
    """Handle viewing certification attempts."""
    if not current_user:
        print("\nError: Please login first.")
        wait_for_enter()
        return
    
    print_header("My Certification Attempts")
    
    try:
        attempts = get_user_certification_attempts(current_user['id'])
        if not attempts:
            print("\nYou have no certification attempts recorded.")
        else:
            print(f"\nTotal Attempts: {len(attempts)}\n")
            for attempt in attempts:
                print(f"Certification: {attempt.get('certification_name')}")
                print(f"Partner: {attempt.get('partner_name')}")
                print(f"Status: {attempt.get('status', 'N/A').upper()}")
                print(f"Attempted: {attempt.get('attempted_at', 'Unknown')}")
                if attempt.get('notes'):
                    print(f"Notes: {attempt.get('notes')}")
                print_separator()
        
        log_activity("Viewed certification attempts", 
                   user_id=current_user['id'], username=current_user.get('username'))
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_analytics():
    """Handle displaying analytics."""
    print_header("Platform Analytics")
    
    try:
        # User statistics
        user_stats = get_user_statistics()
        print("\nUser Statistics:")
        print(f"  Total Users: {user_stats.get('total_users', 0)}")
        print(f"  Admins: {user_stats.get('admin_count', 0)}")
        print(f"  Learners: {user_stats.get('learner_count', 0)}")
        
        # Course statistics
        course_stats = get_course_statistics()
        print("\nCourse Statistics:")
        print(f"  Total Courses: {course_stats.get('total_courses', 0)}")
        print(f"  Total Enrollments: {course_stats.get('total_enrollments', 0)}")
        print(f"  Completed Enrollments: {course_stats.get('completed_enrollments', 0)}")
        
        # Certification statistics
        cert_stats = get_certification_statistics()
        print("\nCertification Statistics:")
        print(f"  Total Certifications: {cert_stats.get('total_certifications', 0)}")
        print(f"  Total Attempts: {cert_stats.get('total_attempts', 0)}")
        print(f"  Passed: {cert_stats.get('passed_attempts', 0)}")
        print(f"  Failed: {cert_stats.get('failed_attempts', 0)}")
        
        if current_user:
            log_activity("Viewed analytics", user_id=current_user['id'], username=current_user.get('username'))
        
        wait_for_enter()
    except Exception as e:
        print(f"\nError: {str(e)}")
        wait_for_enter()


def handle_user_menu():
    """Handle user management menu."""
    while True:
        display_user_menu()
        choice = input("Enter your choice: ").strip()
        
        if choice == '0':
            break
        elif choice == '1':
            handle_user_registration()
        elif choice == '2':
            handle_login()
        elif choice == '3':
            handle_view_profile()
        elif choice == '4':
            handle_update_profile()
        elif choice == '5':
            handle_delete_account()
            if not current_user:
                break  # Exit if user deleted their account
        else:
            print("\nInvalid choice. Please try again.")
            wait_for_enter()


def handle_learning_menu():
    """Handle learning and courses menu."""
    while True:
        display_learning_menu()
        choice = input("Enter your choice: ").strip()
        
        if choice == '0':
            break
        elif choice == '1':
            handle_browse_courses()
        elif choice == '2':
            handle_view_course_details()
        elif choice == '3':
            handle_enroll_course()
        elif choice == '4':
            handle_view_enrollments()
        elif choice == '5':
            handle_update_progress()
        elif choice == '6':
            handle_recommendations()
        else:
            print("\nInvalid choice. Please try again.")
            wait_for_enter()


def handle_certification_menu():
    """Handle certifications menu."""
    while True:
        display_certification_menu()
        choice = input("Enter your choice: ").strip()
        
        if choice == '0':
            break
        elif choice == '1':
            handle_view_certifications()
        elif choice == '2':
            handle_view_cert_requirements()
        elif choice == '3':
            handle_match_certifications()
        elif choice == '4':
            handle_save_cert_attempt()
        elif choice == '5':
            handle_view_cert_attempts()
        else:
            print("\nInvalid choice. Please try again.")
            wait_for_enter()


def main():
    """Main application loop."""
    global current_user
    
    print_header("Welcome to Aves Foundation")
    print("Empowering Local Aviation Talent in Africa")
    print("\nInitializing system...")
    
    # Ensure log file exists
    os.makedirs(os.path.dirname(LOG_FILE), exist_ok=True)
    log_activity("Application started")
    
    # Main application loop
    while True:
        try:
            display_main_menu()
            
            # Show current user status
            if current_user:
                print(f"\nLogged in as: {current_user.get('full_name')} ({current_user.get('role', 'learner').upper()})")
            else:
                print("\nNot logged in. Please login to access full features.")
            
            choice = input("\nEnter your choice: ").strip()
            
            if choice == '0':
                print("\nThank you for using Aves Foundation!")
                log_activity("Application closed", 
                           user_id=current_user.get('id') if current_user else None,
                           username=current_user.get('username') if current_user else None)
                break
            elif choice == '1':
                handle_user_menu()
            elif choice == '2':
                handle_learning_menu()
            elif choice == '3':
                handle_certification_menu()
            elif choice == '4':
                handle_analytics()
            elif choice == '5':
                if current_user:
                    print("\nLogging out...")
                    log_activity("Logged out", user_id=current_user['id'], username=current_user.get('username'))
                    current_user = None
                    print("You have been logged out.")
                    wait_for_enter()
                else:
                    handle_login()
            else:
                print("\nInvalid choice. Please try again.")
                wait_for_enter()
                
        except KeyboardInterrupt:
            print("\n\nExiting application...")
            log_activity("Application interrupted by user",
                       user_id=current_user.get('id') if current_user else None,
                       username=current_user.get('username') if current_user else None)
            break
        except Exception as e:
            print(f"\nAn unexpected error occurred: {str(e)}")
            print("The application will continue running.")
            log_activity(f"Error occurred: {str(e)}",
                       user_id=current_user.get('id') if current_user else None,
                       username=current_user.get('username') if current_user else None)
            wait_for_enter()


if __name__ == "__main__":
    main()


