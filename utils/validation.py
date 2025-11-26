"""
Validation Utilities Module
Provides input validation functions for the Aves Foundation platform.
Includes email, password, menu choice, and input cleaning utilities.
"""

import re
from typing import Any, Optional, Tuple


def validate_email(email: str) -> bool:
    """
    Validate email address format.
    
    Args:
        email (str): Email address to validate
        
    Returns:
        bool: True if email is valid, False otherwise
    """
    if not email or not isinstance(email, str):
        return False
    
    # Basic email regex pattern
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email.strip()))


def validate_password(password: str) -> Tuple[bool, str]:
    """
    Validate password strength.
    Requirements: at least 8 characters, contains uppercase, lowercase, and number.
    
    Args:
        password (str): Password to validate
        
    Returns:
        tuple[bool, str]: (is_valid, error_message)
    """
    if not password:
        return False, "Password cannot be empty."
    
    if len(password) < 8:
        return False, "Password must be at least 8 characters long."
    
    if not re.search(r'[A-Z]', password):
        return False, "Password must contain at least one uppercase letter."
    
    if not re.search(r'[a-z]', password):
        return False, "Password must contain at least one lowercase letter."
    
    if not re.search(r'\d', password):
        return False, "Password must contain at least one number."
    
    return True, "Password is valid."


def validate_menu_choice(choice: str, valid_options: list[str | int]) -> bool:
    """
    Validate if a menu choice is within valid options.
    
    Args:
        choice (str): User's menu choice
        valid_options (list): List of valid option values
        
    Returns:
        bool: True if choice is valid, False otherwise
    """
    if not choice:
        return False
    
    # Convert choice to appropriate type if needed
    try:
        # Try to convert to int if valid_options contains ints
        if any(isinstance(opt, int) for opt in valid_options):
            choice_int = int(choice)
            return choice_int in valid_options
        else:
            return choice.strip().lower() in [str(opt).lower() for opt in valid_options]
    except ValueError:
        return choice.strip().lower() in [str(opt).lower() for opt in valid_options]


def clean_input(input_string: str, max_length: Optional[int] = None) -> str:
    """
    Clean and sanitize user input.
    
    Args:
        input_string (str): Input string to clean
        max_length (Optional[int]): Maximum length to truncate to
        
    Returns:
        str: Cleaned input string
    """
    if not input_string:
        return ""
    
    # Strip whitespace
    cleaned = input_string.strip()
    
    # Remove excessive whitespace
    cleaned = re.sub(r'\s+', ' ', cleaned)
    
    # Truncate if max_length is specified
    if max_length and len(cleaned) > max_length:
        cleaned = cleaned[:max_length]
    
    return cleaned


def validate_name(name: str) -> Tuple[bool, str]:
    """
    Validate a person's name.
    
    Args:
        name (str): Name to validate
        
    Returns:
        tuple[bool, str]: (is_valid, error_message)
    """
    if not name:
        return False, "Name cannot be empty."
    
    cleaned = clean_input(name)
    
    if len(cleaned) < 2:
        return False, "Name must be at least 2 characters long."
    
    if len(cleaned) > 50:
        return False, "Name must be less than 50 characters."
    
    # Check for valid characters (letters, spaces, hyphens, apostrophes)
    if not re.match(r"^[a-zA-Z\s'-]+$", cleaned):
        return False, "Name can only contain letters, spaces, hyphens, and apostrophes."
    
    return True, "Name is valid."


def validate_phone(phone: str) -> bool:
    """
    Validate phone number format (basic validation).
    
    Args:
        phone (str): Phone number to validate
        
    Returns:
        bool: True if phone number format is valid, False otherwise
    """
    if not phone:
        return False
    
    # Remove common formatting characters
    cleaned = re.sub(r'[\s\-\(\)\+]', '', phone)
    
    # Check if it's all digits and has reasonable length (7-15 digits)
    if re.match(r'^\d{7,15}$', cleaned):
        return True
    
    return False


def validate_non_empty(input_string: str, field_name: str = "Field") -> Tuple[bool, str]:
    """
    Validate that a string is not empty.
    
    Args:
        input_string (str): String to validate
        field_name (str): Name of the field for error message
        
    Returns:
        tuple[bool, str]: (is_valid, error_message)
    """
    if not input_string or not input_string.strip():
        return False, f"{field_name} cannot be empty."
    return True, "Valid."


def validate_numeric_range(value: str, min_val: int, max_val: int) -> Tuple[bool, str]:
    """
    Validate that a numeric value is within a specified range.
    
    Args:
        value (str): Numeric value as string
        min_val (int): Minimum allowed value
        max_val (int): Maximum allowed value
        
    Returns:
        tuple[bool, str]: (is_valid, error_message)
    """
    try:
        num_value = int(value)
        if min_val <= num_value <= max_val:
            return True, "Valid."
        else:
            return False, f"Value must be between {min_val} and {max_val}."
    except ValueError:
        return False, "Value must be a valid number."

