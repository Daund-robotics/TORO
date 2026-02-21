from flask import Flask, send_from_directory
import os

app = Flask(__name__)

# Serve the index.html from the root directory
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

# Serve other static files (js, css) from the root directory
@app.route('/<path:path>')
def send_report(path):
    return send_from_directory('.', path)

if __name__ == '__main__':
    # Run the app on all available interfaces (0.0.0.0) at port 5000
    # Perfect for the Raspberry Pi environment
    print("Cosmic Astrology Server starting on http://0.0.0.0:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
