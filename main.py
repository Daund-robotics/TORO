from flask import Flask, send_from_directory
import os
import sys

# Get the absolute path of the current directory to avoid "loading..." issues
# when running from different terminals or locations.
BASE_DIR = os.path.abspath(os.path.dirname(__file__))

app = Flask(__name__, static_folder=BASE_DIR, static_url_path='')

@app.route('/')
def index():
    # Explicitly serve index.html from the absolute path
    return send_from_directory(BASE_DIR, 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    # Serve any other file (css, js, images) from the absolute path
    return send_from_directory(BASE_DIR, filename)

if __name__ == '__main__':
    print("\n" + "="*50)
    print(" COSMIC ASTROLOGY SERVER ")
    print("="*50)
    print(f"Directory: {BASE_DIR}")
    print(f"Local Access: http://localhost:5000")
    
    # Run on 0.0.0.0 so it's accessible from other devices (like your phone/tablet)
    # in the same network when running on Raspberry Pi.
    app.run(host='0.0.0.0', port=5000, debug=False)
