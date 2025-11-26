"""
Storage Utilities Module
Handles all JSON file operations for the Aves Foundation platform.
Provides safe reading, writing, and appending functionality.
"""

import json
import os
from typing import Any, Dict, List, Optional


def read_json(file_path: str) -> Optional[Dict | List]:
    """
    Safely read a JSON file and return its contents.
    
    Args:
        file_path (str): Path to the JSON file to read
        
    Returns:
        Optional[Dict | List]: The parsed JSON data, or None if file doesn't exist or is invalid
    """
    try:
        # Check if file exists
        if not os.path.exists(file_path):
            return None
            
        # Read and parse JSON file
        with open(file_path, 'r', encoding='utf-8') as file:
            data = json.load(file)
            return data
    except json.JSONDecodeError:
        # Handle corrupted JSON files
        print(f"Error: {file_path} contains invalid JSON data.")
        return None
    except Exception as e:
        print(f"Error reading {file_path}: {str(e)}")
        return None


def write_json(file_path: str, data: Any) -> bool:
    """
    Write data to a JSON file with proper formatting.
    
    Args:
        file_path (str): Path to the JSON file to write
        data (Any): Data to write (dict, list, etc.)
        
    Returns:
        bool: True if successful, False otherwise
    """
    try:
        # Create directory if it doesn't exist
        os.makedirs(os.path.dirname(file_path), exist_ok=True)
        
        # Write data to JSON file with indentation for readability
        with open(file_path, 'w', encoding='utf-8') as file:
            json.dump(data, file, indent=4, ensure_ascii=False)
        return True
    except Exception as e:
        print(f"Error writing to {file_path}: {str(e)}")
        return False


def append_json(file_path: str, new_item: Any) -> bool:
    """
    Append a new item to a JSON array file.
    
    Args:
        file_path (str): Path to the JSON file
        new_item (Any): Item to append to the array
        
    Returns:
        bool: True if successful, False otherwise
    """
    try:
        # Read existing data
        data = read_json(file_path)
        
        # Initialize as list if file doesn't exist or is empty
        if data is None:
            data = []
        elif not isinstance(data, list):
            print(f"Error: {file_path} does not contain a JSON array.")
            return False
        
        # Append new item
        data.append(new_item)
        
        # Write back to file
        return write_json(file_path, data)
    except Exception as e:
        print(f"Error appending to {file_path}: {str(e)}")
        return False


def safe_load_json(file_path: str, default: Any = None) -> Any:
    """
    Safely load JSON file with a default value if file doesn't exist.
    
    Args:
        file_path (str): Path to the JSON file
        default (Any): Default value to return if file doesn't exist (default: None)
        
    Returns:
        Any: The loaded data or default value
    """
    data = read_json(file_path)
    if data is None:
        return default if default is not None else []
    return data


def update_json_item(file_path: str, identifier_key: str, identifier_value: Any, updates: Dict) -> bool:
    """
    Update a specific item in a JSON array file.
    
    Args:
        file_path (str): Path to the JSON file
        identifier_key (str): Key to identify the item (e.g., 'id', 'email')
        identifier_value (Any): Value to match
        updates (Dict): Dictionary of fields to update
        
    Returns:
        bool: True if item was found and updated, False otherwise
    """
    try:
        data = read_json(file_path)
        
        if data is None or not isinstance(data, list):
            return False
        
        # Find and update the item
        for item in data:
            if isinstance(item, dict) and item.get(identifier_key) == identifier_value:
                item.update(updates)
                return write_json(file_path, data)
        
        return False
    except Exception as e:
        print(f"Error updating item in {file_path}: {str(e)}")
        return False


def delete_json_item(file_path: str, identifier_key: str, identifier_value: Any) -> bool:
    """
    Delete a specific item from a JSON array file.
    
    Args:
        file_path (str): Path to the JSON file
        identifier_key (str): Key to identify the item
        identifier_value (Any): Value to match
        
    Returns:
        bool: True if item was found and deleted, False otherwise
    """
    try:
        data = read_json(file_path)
        
        if data is None or not isinstance(data, list):
            return False
        
        # Find and remove the item
        original_length = len(data)
        data = [item for item in data if not (isinstance(item, dict) and item.get(identifier_key) == identifier_value)]
        
        if len(data) < original_length:
            return write_json(file_path, data)
        
        return False
    except Exception as e:
        print(f"Error deleting item from {file_path}: {str(e)}")
        return False


