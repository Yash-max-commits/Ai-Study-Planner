# backend/app.py
import os
from flask import Flask, render_template, request, jsonify, abort
from flask_cors import CORS  # For React Native app API access
from gemini_client import GeminiClient  # Your custom Gemini client

# Set up Flask app with template and static folders
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
app = Flask(__name__, template_folder=os.path.join(BASE_DIR, 'templates'), static_folder=os.path.join(BASE_DIR, 'static'))
CORS(app)  # Enable CORS for all routes (React Native compatibility)

# Initialize Gemini client
try:
    client = GeminiClient()
except ImportError:
    print("Warning: gemini_client not found. Ensure it's implemented.")
    client = None

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/<page_name>')
def render_page(page_name):
    # Ensure the page name ends with .html
    if not page_name.endswith('.html'):
        page_name += '.html'
    
    # Check if the template exists in the templates/ folder
    template_path = os.path.join(app.template_folder, page_name)
    if not os.path.exists(template_path):
        abort(404)  # Return 404 if the template doesn't exist
    
    return render_template(page_name)

@app.route('/api/chat', methods=['POST'])
def chat():
    if client is None:
        return jsonify({'error': 'Gemini client not initialized'}), 500
    
    payload = request.get_json(silent=True) or {}
    user_message = payload.get('message', '').strip()
    if not user_message:
        return jsonify({'error': 'No message provided'}), 400

    try:
        response_text = client.generate_response(user_message)
        return jsonify({'response': response_text})
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        return jsonify({'error': 'Error generating response'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)  # Bind to all interfaces