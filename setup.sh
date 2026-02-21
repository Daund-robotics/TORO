#!/bin/bash

# Exit on any error
set -e

echo "--- Initializing Cosmic Astrology Setup on Raspberry Pi ---"

# Step 1: Update system packages
echo "Updating system packages..."
sudo apt-get update -y

# Step 2: Install Python 3 and pip if not already present
echo "Ensuring Python 3 and pip are installed..."
sudo apt-get install -y python3 python3-pip python3-venv

# Step 3: Create a virtual environment
echo "Creating a Python virtual environment (venv)..."
python3 -m venv venv

# Step 4: Activate venv and install requirements
echo "Installing dependencies from requirements.txt..."
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo ""
echo "--- Setup Complete! ---"
echo "To start the Astrology server, run:"
echo "source venv/bin/activate && python main.py"
echo ""
echo "Access the app at http://<your-pi-ip>:5000"
