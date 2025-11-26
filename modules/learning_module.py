"""
Learning Module
Handles course management, enrollment, progress tracking, and course recommendations
for the Aves Foundation platform.
"""

import os
from typing import Dict, List, Optional, Tuple

# Import utilities
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.storage import read_json, write_json, update_json_item, safe_load_json
from utils.validation import clean_input, validate_non_empty
from modules.user_module import get_user_by_id, update_json_item as update_user


# File paths
COURSES_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'courses.json')
USERS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'users.json')


def load_courses() -> List[Dict]:
    """
    Load all courses from the JSON file.
    
    Returns:
        List[Dict]: List of course dictionaries
    """
    return safe_load_json(COURSES_FILE, default=[])


def save_courses(courses: List[Dict]) -> bool:
    """
    Save courses list to JSON file.
    
    Args:
        courses (List[Dict]): List of course dictionaries to save
        
    Returns:
        bool: True if successful, False otherwise
    """
    return write_json(COURSES_FILE, courses)


def list_courses() -> List[Dict]:
    """
    Get a list of all available courses.
    
    Returns:
        List[Dict]: List of all courses
    """
    return load_courses()


def view_course_details(course_id: int) -> Tuple[Optional[Dict], str]:
    """
    View detailed information about a specific course.
    
    Args:
        course_id (int): Course ID
        
    Returns:
        Tuple[Optional[Dict], str]: (course_dict, message)
    """
    courses = load_courses()
    
    for course in courses:
        if course.get('id') == course_id:
            return course, "Course details retrieved successfully."
    
    return None, "Course not found."


def enroll_in_course(user_id: int, course_id: int) -> Tuple[bool, str]:
    """
    Enroll a user in a course.
    
    Args:
        user_id (int): User ID
        course_id (int): Course ID
        
    Returns:
        Tuple[bool, str]: (success, message)
    """
    try:
        # Check if course exists
        course, course_msg = view_course_details(course_id)
        if not course:
            return False, course_msg
        
        # Get user data
        user = get_user_by_id(user_id)
        if not user:
            return False, "User not found."
        
        # Check if already enrolled
        enrolled_courses = user.get('enrolled_courses', [])
        if any(ec.get('course_id') == course_id for ec in enrolled_courses):
            return False, "You are already enrolled in this course."
        
        # Add enrollment
        enrollment = {
            'course_id': course_id,
            'course_name': course.get('title', ''),
            'enrolled_at': __import__('datetime').datetime.now().isoformat(),
            'progress': 0,
            'completed': False,
            'completed_at': None
        }
        
        enrolled_courses.append(enrollment)
        
        # Update user's enrolled courses
        users = safe_load_json(USERS_FILE, default=[])
        for u in users:
            if u.get('id') == user_id:
                u['enrolled_courses'] = enrolled_courses
                break
        
        if write_json(USERS_FILE, users):
            return True, f"Successfully enrolled in '{course.get('title', '')}'!"
        else:
            return False, "Error saving enrollment. Please try again."
            
    except Exception as e:
        return False, f"Enrollment error: {str(e)}"


def update_learning_progress(user_id: int, course_id: int, progress: int) -> Tuple[bool, str]:
    """
    Update a user's progress in a course.
    
    Args:
        user_id (int): User ID
        course_id (int): Course ID
        progress (int): Progress percentage (0-100)
        
    Returns:
        Tuple[bool, str]: (success, message)
    """
    try:
        # Validate progress
        if progress < 0 or progress > 100:
            return False, "Progress must be between 0 and 100."
        
        # Get user data
        users = safe_load_json(USERS_FILE, default=[])
        user = None
        user_index = -1
        
        for i, u in enumerate(users):
            if u.get('id') == user_id:
                user = u
                user_index = i
                break
        
        if not user:
            return False, "User not found."
        
        # Update progress in enrolled courses
        enrolled_courses = user.get('enrolled_courses', [])
        updated = False
        
        for enrollment in enrolled_courses:
            if enrollment.get('course_id') == course_id:
                enrollment['progress'] = progress
                if progress >= 100:
                    enrollment['completed'] = True
                    enrollment['completed_at'] = __import__('datetime').datetime.now().isoformat()
                updated = True
                break
        
        if not updated:
            return False, "You are not enrolled in this course."
        
        # Save updated user data
        users[user_index] = user
        if write_json(USERS_FILE, users):
            return True, "Progress updated successfully!"
        else:
            return False, "Error saving progress. Please try again."
            
    except Exception as e:
        return False, f"Progress update error: {str(e)}"


def get_user_enrollments(user_id: int) -> List[Dict]:
    """
    Get all courses a user is enrolled in.
    
    Args:
        user_id (int): User ID
        
    Returns:
        List[Dict]: List of enrollment dictionaries
    """
    user = get_user_by_id(user_id)
    if user:
        return user.get('enrolled_courses', [])
    return []


def recommend_courses(user_id: int) -> List[Dict]:
    """
    Recommend courses based on user's skills and enrolled courses.
    
    Args:
        user_id (int): User ID
        
    Returns:
        List[Dict]: List of recommended course dictionaries
    """
    try:
        user = get_user_by_id(user_id)
        if not user:
            return []
        
        all_courses = load_courses()
        enrolled_course_ids = [ec.get('course_id') for ec in user.get('enrolled_courses', [])]
        
        # Get user's skills/interests from profile (if available)
        # For now, we'll recommend courses not yet enrolled
        recommended = []
        
        for course in all_courses:
            course_id = course.get('id')
            if course_id not in enrolled_course_ids:
                # Simple recommendation logic: prioritize beginner courses
                # In a real system, this would use ML or more sophisticated matching
                recommended.append(course)
        
        # Sort by difficulty level (beginner first) and limit to top 5
        difficulty_order = {'beginner': 1, 'intermediate': 2, 'advanced': 3}
        recommended.sort(key=lambda x: difficulty_order.get(x.get('difficulty', 'intermediate').lower(), 2))
        
        return recommended[:5]
        
    except Exception as e:
        print(f"Error generating recommendations: {str(e)}")
        return []


def get_course_statistics() -> Dict:
    """
    Get statistics about courses and enrollments.
    
    Returns:
        Dict: Dictionary containing course statistics
    """
    courses = load_courses()
    users = safe_load_json(USERS_FILE, default=[])
    
    total_courses = len(courses)
    total_enrollments = 0
    completed_enrollments = 0
    
    for user in users:
        enrollments = user.get('enrolled_courses', [])
        total_enrollments += len(enrollments)
        completed_enrollments += sum(1 for e in enrollments if e.get('completed', False))
    
    return {
        'total_courses': total_courses,
        'total_enrollments': total_enrollments,
        'completed_enrollments': completed_enrollments
    }


