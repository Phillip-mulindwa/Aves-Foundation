"""
Certification Module
Handles certification partners, requirements, user matching, and certification attempts
for the Aves Foundation platform. Structured for future API integration.
"""

import os
from typing import Dict, List, Optional, Tuple

# Import utilities
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.storage import read_json, write_json, safe_load_json, update_json_item
from modules.user_module import get_user_by_id


# File paths
CERTIFICATIONS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'certifications.json')
USERS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'users.json')


def load_certifications() -> List[Dict]:
    """
    Load all certifications from the JSON file.
    
    Returns:
        List[Dict]: List of certification dictionaries
    """
    return safe_load_json(CERTIFICATIONS_FILE, default=[])


def save_certifications(certifications: List[Dict]) -> bool:
    """
    Save certifications list to JSON file.
    
    Args:
        certifications (List[Dict]): List of certification dictionaries to save
        
    Returns:
        bool: True if successful, False otherwise
    """
    return write_json(CERTIFICATIONS_FILE, certifications)


def list_certification_partners() -> List[Dict]:
    """
    Get a list of all certification partners and their certifications.
    
    Returns:
        List[Dict]: List of certification dictionaries with partner information
    """
    return load_certifications()


def view_certification_requirements(certification_id: int) -> Tuple[Optional[Dict], str]:
    """
    View detailed requirements for a specific certification.
    
    Args:
        certification_id (int): Certification ID
        
    Returns:
        Tuple[Optional[Dict], str]: (certification_dict, message)
    """
    certifications = load_certifications()
    
    for cert in certifications:
        if cert.get('id') == certification_id:
            return cert, "Certification requirements retrieved successfully."
    
    return None, "Certification not found."


def match_user_to_certifications(user_id: int) -> List[Dict]:
    """
    Match a user to suitable certifications based on their completed courses and skills.
    
    Args:
        user_id (int): User ID
        
    Returns:
        List[Dict]: List of matched certification dictionaries with match scores
    """
    try:
        user = get_user_by_id(user_id)
        if not user:
            return []
        
        certifications = load_certifications()
        matched = []
        
        # Get user's completed courses
        enrolled_courses = user.get('enrolled_courses', [])
        completed_course_ids = [ec.get('course_id') for ec in enrolled_courses if ec.get('completed', False)]
        
        # Match certifications based on required courses
        for cert in certifications:
            required_courses = cert.get('required_courses', [])
            match_score = 0
            total_required = len(required_courses)
            
            if total_required > 0:
                # Calculate match score based on completed required courses
                completed_required = sum(1 for rc in required_courses if rc in completed_course_ids)
                match_score = (completed_required / total_required) * 100
            else:
                # If no specific requirements, give a base score
                match_score = 50
            
            # Add match information to certification
            cert_with_match = cert.copy()
            cert_with_match['match_score'] = round(match_score, 2)
            cert_with_match['eligible'] = match_score >= cert.get('minimum_match_score', 70)
            
            matched.append(cert_with_match)
        
        # Sort by match score (highest first)
        matched.sort(key=lambda x: x.get('match_score', 0), reverse=True)
        
        return matched
        
    except Exception as e:
        print(f"Error matching certifications: {str(e)}")
        return []


def save_certification_attempt(user_id: int, certification_id: int, 
                               status: str = "pending", notes: Optional[str] = None) -> Tuple[bool, str]:
    """
    Save a certification attempt for a user.
    
    Args:
        user_id (int): User ID
        certification_id (int): Certification ID
        status (str): Attempt status (pending, passed, failed, in_progress)
        notes (Optional[str]): Additional notes about the attempt
        
    Returns:
        Tuple[bool, str]: (success, message)
    """
    try:
        # Validate status
        valid_statuses = ['pending', 'passed', 'failed', 'in_progress']
        if status not in valid_statuses:
            return False, f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
        
        # Check if certification exists
        cert, cert_msg = view_certification_requirements(certification_id)
        if not cert:
            return False, cert_msg
        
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
        
        # Create certification attempt
        attempt = {
            'certification_id': certification_id,
            'certification_name': cert.get('name', ''),
            'partner_name': cert.get('partner', ''),
            'status': status,
            'attempted_at': __import__('datetime').datetime.now().isoformat(),
            'notes': notes if notes else ""
        }
        
        # Add to user's certification attempts
        certification_attempts = user.get('certification_attempts', [])
        certification_attempts.append(attempt)
        user['certification_attempts'] = certification_attempts
        
        # Save updated user data
        users[user_index] = user
        if write_json(USERS_FILE, users):
            return True, f"Certification attempt saved successfully!"
        else:
            return False, "Error saving certification attempt. Please try again."
            
    except Exception as e:
        return False, f"Error saving certification attempt: {str(e)}"


def get_user_certification_attempts(user_id: int) -> List[Dict]:
    """
    Get all certification attempts for a user.
    
    Args:
        user_id (int): User ID
        
    Returns:
        List[Dict]: List of certification attempt dictionaries
    """
    user = get_user_by_id(user_id)
    if user:
        return user.get('certification_attempts', [])
    return []


def get_certification_statistics() -> Dict:
    """
    Get statistics about certifications and attempts.
    
    Returns:
        Dict: Dictionary containing certification statistics
    """
    certifications = load_certifications()
    users = safe_load_json(USERS_FILE, default=[])
    
    total_certifications = len(certifications)
    total_attempts = 0
    passed_attempts = 0
    failed_attempts = 0
    
    for user in users:
        attempts = user.get('certification_attempts', [])
        total_attempts += len(attempts)
        passed_attempts += sum(1 for a in attempts if a.get('status') == 'passed')
        failed_attempts += sum(1 for a in attempts if a.get('status') == 'failed')
    
    return {
        'total_certifications': total_certifications,
        'total_attempts': total_attempts,
        'passed_attempts': passed_attempts,
        'failed_attempts': failed_attempts
    }


# Future API integration functions (placeholder structure)
def fetch_certifications_from_api(api_endpoint: str) -> List[Dict]:
    """
    Placeholder function for future API integration.
    This would fetch certifications from an external API.
    
    Args:
        api_endpoint (str): API endpoint URL
        
    Returns:
        List[Dict]: List of certification dictionaries from API
    """
    # TODO: Implement API integration
    # Example structure:
    # import requests
    # response = requests.get(api_endpoint)
    # return response.json()
    return []


def sync_certifications_with_api(api_endpoint: str) -> bool:
    """
    Placeholder function for syncing local certifications with API.
    
    Args:
        api_endpoint (str): API endpoint URL
        
    Returns:
        bool: True if sync successful, False otherwise
    """
    # TODO: Implement API sync
    return False


