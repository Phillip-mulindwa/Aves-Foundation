#!/bin/bash
echo "Starting Aves Foundation Web Application..."
echo ""
echo "Installing dependencies..."
pip install -r requirements.txt
echo ""
echo "Starting web server..."
echo "Open your browser and navigate to: http://localhost:5000"
echo ""
python app.py


