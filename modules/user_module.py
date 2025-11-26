"""
User Module
Handles all user-related operations including registration, login, profile management,
and user data persistence for the Aves Foundation platform.
"""

import hashlib
import os
from datetime import datetime
from typing import Dict, List, Optional, Tuple

# Import utilities
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.storage import read_json, write_json, update_json_item, delete_json_item, safe_load_json
from utils.validation import validate_email, validate_password, validate_name, clean_input, validate_non_empty


# File path for user data
USERS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'users.json')


def hash_password(password: str) -> str:
    """
    Hash a password using SHA-256 algorithm.
    
    Args:
        password (str): Plain text password
        
    Returns:
        str: Hashed password
    """
    return hashlib.sha256(password.encode()).hexdigest()


def load_users() -> List[Dict]:
    """
    Load all users from the JSON file.
    
    Returns:
        List[Dict]: List of user dictionaries
    """
    return safe_load_json(USERS_FILE, default=[])


def save_users(users: List[Dict]) -> bool:
    """
    Save users list to JSON file.
    
    Args:
        users (List[Dict]): List of user dictionaries to save
        
    Returns:
        bool: True if successful, False otherwise
    """
    return write_json(USERS_FILE, users)


def check_duplicate_email(email: str) -> bool:
    """
    Check if an email already exists in the system.
    
    Args:
        email (str): Email address to check
        
    Returns:
        bool: True if email exists, False otherwise
    """
    users = load_users()
    email_lower = email.lower().strip()
    return any(user.get('email', '').lower() == email_lower for user in users)


def check_duplicate_username(username: str) -> bool:
    """
    Check if a username already exists in the system.
    
    Args:
        username (str): Username to check
        
    Returns:
        bool: True if username exists, False otherwise
    """
    users = load_users()
    username_lower = username.lower().strip()
    return any(user.get('username', '').lower() == username_lower for user in users)


def register_user(username: str, email: str, password: str, full_name: str, 
                  role: str = "learner", phone: Optional[str] = None, 
                  country: Optional[str] = None) -> Tuple[bool, str]:
    """
    Register a new user in the system.
    
    Args:
        username (str): Unique username
        email (str): User's email address
        password (str): User's password
        full_name (str): User's full name
        role (str): User role (default: "learner", can be "admin")
        phone (Optional[str]): User's phone number
        country (Optional[str]): User's country
        
    Returns:
        Tuple[bool, str]: (success, message)
    """
    try:
        # Validate inputs
        if not username or not username.strip():
            return False, "Username cannot be empty."
        
        username = clean_input(username)
        if len(username) < 3:
            return False, "Username must be at least 3 characters long."
        
        if check_duplicate_username(username):
            return False, "Username already exists. Please choose another."
        
        if not validate_email(email):
            return False, "Invalid email address format."
        
        if check_duplicate_email(email):
            return False, "Email already registered. Please use another email."
        
        password_valid, password_msg = validate_password(password)
        if not password_valid:
            return False, password_msg
        
        name_valid, name_msg = validate_name(full_name)
        if not name_valid:
            return False, name_msg
        
        # Validate role
        if role not in ["learner", "admin"]:
            role = "learner"
        
        # Load existing users
        users = load_users()
        
        # Create new user dictionary
        new_user = {
            "id": len(users) + 1,  # Simple ID generation
            "username": username,
            "email": email.lower().strip(),
            "password": hash_password(password),
            "full_name": clean_input(full_name),
            "role": role,
            "phone": clean_input(phone) if phone else "",
            "country": clean_input(country) if country else "",
            "created_at": datetime.now().isoformat(),
            "last_login": None,
            "enrolled_courses": [],
            "certification_attempts": []
        }
        
        # Add user to list
        users.append(new_user)
        
        # Save to file
        if save_users(users):
            return True, f"User '{username}' registered successfully!"
        else:
            return False, "Error saving user data. Please try again."
            
    except Exception as e:
        return False, f"Registration error: {str(e)}"


def login_user(username: str, password: str) -> Tuple[Optional[Dict], str]:
    """
    Authenticate a user and return user data if successful.
    
    Args:
        username (str): Username or email
        password (str): Plain text password
        
    Returns:
        Tuple[Optional[Dict], str]: (user_dict, message)
    """
    try:
        users = load_users()
        
        if not users:
            return None, "No users found. Please register first."
        
        # Try to find user by username or email
        hashed_password = hash_password(password)
        user = None
        
        for u in users:
            if (u.get('username', '').lower() == username.lower().strip() or 
                u.get('email', '').lower() == username.lower().strip()):
                if u.get('password') == hashed_password:
                    user = u
                    break
        
        if not user:
            return None, "Invalid username/email or password."
        
        # Update last login time
        user['last_login'] = datetime.now().isoformat()
        update_json_item(USERS_FILE, 'id', user['id'], {'last_login': user['last_login']})
        
        # Return user data without password
        user_data = user.copy()
        user_data.pop('password', None)
        
        return user_data, f"Welcome back, {user['full_name']}!"
        
    except Exception as e:
        return None, f"Login error: {str(e)}"


def get_user_by_id(user_id: int) -> Optional[Dict]:
    """
    Get user data by user ID.
    
    Args:
        user_id (int): User ID
        
    Returns:
        Optional[Dict]: User dictionary or None if not found
    """
    users = load_users()
    for user in users:
        if user.get('id') == user_id:
            user_data = user.copy()
            user_data.pop('password', None)  # Remove password for security
            return user_data
    return None


def view_profile(user_id: int) -> Tuple[Optional[Dict], str]:
    """
    View a user's profile information.
    
    Args:
        user_id (int): User ID
        
    Returns:
        Tuple[Optional[Dict], str]: (user_dict, message)
    """
    user = get_user_by_id(user_id)
    if user:
        return user, "Profile retrieved successfully."
    return None, "User not found."


def update_profile(user_id: int, updates: Dict) -> Tuple[bool, str]:
    """
    Update user profile information.
    
    Args:
        user_id (int): User ID
        updates (Dict): Dictionary of fields to update
        
    Returns:
        Tuple[bool, str]: (success, message)
    """
    try:
        user = get_user_by_id(user_id)
        if not user:
            return False, "User not found."
        
        # Fields that can be updated
        allowed_fields = ['full_name', 'phone', 'country']
        filtered_updates = {}
        
        for field, value in updates.items():
            if field in allowed_fields:
                if field == 'full_name':
                    name_valid, name_msg = validate_name(value)
                    if not name_valid:
                        return False, name_msg
                    filtered_updates[field] = clean_input(value)
                else:
                    filtered_updates[field] = clean_input(value) if value else ""
        
        if not filtered_updates:
            return False, "No valid fields to update."
        
        # Update user data
        if update_json_item(USERS_FILE, 'id', user_id, filtered_updates):
            return True, "Profile updated successfully!"
        else:
            return False, "Error updating profile. Please try again."
            
    except Exception as e:
        return False, f"Update error: {str(e)}"


def delete_profile(user_id: int, confirm_password: str) -> Tuple[bool, str]:
    """
    Delete a user profile (requires password confirmation).
    
    Args:
        user_id (int): User ID
        confirm_password (str): Password for confirmation
        
    Returns:
        Tuple[bool, str]: (success, message)
    """
    try:
        users = load_users()
        user = None
        
        # Find user and verify password
        for u in users:
            if u.get('id') == user_id:
                if u.get('password') == hash_password(confirm_password):
                    user = u
                    break
                else:
                    return False, "Incorrect password. Account deletion cancelled."
        
        if not user:
            return False, "User not found."
        
        # Delete user
        if delete_json_item(USERS_FILE, 'id', user_id):
            return True, "Account deleted successfully."
        else:
            return False, "Error deleting account. Please try again."
            
    except Exception as e:
        return False, f"Deletion error: {str(e)}"


def get_user_statistics() -> Dict:
    """
    Get statistics about users in the system.
    
    Returns:
        Dict: Dictionary containing user statistics
    """
    users = load_users()
    
    total_users = len(users)
    admin_count = sum(1 for u in users if u.get('role') == 'admin')
    learner_count = sum(1 for u in users if u.get('role') == 'learner')
    
    return {
        'total_users': total_users,
        'admin_count': admin_count,
        'learner_count': learner_count
    }


