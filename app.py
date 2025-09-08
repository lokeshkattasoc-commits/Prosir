from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from PIL import Image, ImageEnhance, ImageFilter
import io
import base64
import os
from werkzeug.utils import secure_filename
import cv2
import numpy as np

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
PROCESSED_FOLDER = 'processed'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}

# Create folders if they don't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(PROCESSED_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def enhance_image(image, enhancement_type):
    """Apply various image enhancements"""
    if enhancement_type == 'brightness':
        enhancer = ImageEnhance.Brightness(image)
        return enhancer.enhance(1.1)
    elif enhancement_type == 'contrast':
        enhancer = ImageEnhance.Contrast(image)
        return enhancer.enhance(1.2)
    elif enhancement_type == 'sharpness':
        enhancer = ImageEnhance.Sharpness(image)
        return enhancer.enhance(1.5)
    elif enhancement_type == 'color':
        enhancer = ImageEnhance.Color(image)
        return enhancer.enhance(1.1)
    return image

def remove_background(image):
    """Remove background and make it white"""
    # Convert to RGBA if not already
    if image.mode != 'RGBA':
        image = image.convert('RGBA')
    
    # Convert to numpy array
    img_array = np.array(image)
    
    # Create a white background
    white_background = np.ones_like(img_array) * 255
    white_background[:, :, 3] = 255  # Full opacity
    
    # Simple background removal (you can implement more sophisticated methods)
    # This is a basic implementation - for production, consider using AI-based methods
    
    # Convert to grayscale for thresholding
    gray = cv2.cvtColor(img_array[:, :, :3], cv2.COLOR_RGB2GRAY)
    
    # Apply threshold to create mask
    _, mask = cv2.threshold(gray, 240, 255, cv2.THRESH_BINARY)
    
    # Invert mask
    mask = 255 - mask
    
    # Apply mask to alpha channel
    img_array[:, :, 3] = mask
    
    # Convert back to PIL Image
    return Image.fromarray(img_array)

def process_photo(image, requirements):
    """Process photo according to exam requirements"""
    # Resize to required dimensions
    dimensions = requirements.get('dimensions', '200x250').split('x')
    width, height = int(dimensions[0]), int(dimensions[1])
    
    # Resize image maintaining aspect ratio
    image.thumbnail((width, height), Image.Resampling.LANCZOS)
    
    # Create new image with white background
    new_image = Image.new('RGB', (width, height), 'white')
    
    # Calculate position to center the image
    x = (width - image.width) // 2
    y = (height - image.height) // 2
    
    # Paste the image
    new_image.paste(image, (x, y))
    
    # Apply enhancements
    new_image = enhance_image(new_image, 'contrast')
    new_image = enhance_image(new_image, 'sharpness')
    
    return new_image

def process_signature(image, requirements):
    """Process signature according to exam requirements"""
    # Resize to required dimensions
    dimensions = requirements.get('dimensions', '140x60').split('x')
    width, height = int(dimensions[0]), int(dimensions[1])
    
    # Convert to grayscale
    if image.mode != 'L':
        image = image.convert('L')
    
    # Enhance contrast
    enhancer = ImageEnhance.Contrast(image)
    image = enhancer.enhance(2.0)
    
    # Resize image maintaining aspect ratio
    image.thumbnail((width, height), Image.Resampling.LANCZOS)
    
    # Create new image with white background
    new_image = Image.new('L', (width, height), 255)
    
    # Calculate position to center the image
    x = (width - image.width) // 2
    y = (height - image.height) // 2
    
    # Paste the image
    new_image.paste(image, (x, y))
    
    return new_image

@app.route('/process-image', methods=['POST'])
def process_image():
    try:
        # Get data from request
        data = request.get_json()
        
        # Extract base64 image data
        image_data = data.get('image')
        exam_body = data.get('examBody')
        exam_name = data.get('examName')
        image_type = data.get('imageType')
        
        if not image_data or not exam_body or not exam_name or not image_type:
            return jsonify({'error': 'Missing required parameters'}), 400
        
        # Remove data URL prefix if present
        if image_data.startswith('data:image'):
            image_data = image_data.split(',')[1]
        
        # Decode base64 image
        image_bytes = base64.b64decode(image_data)
        image = Image.open(io.BytesIO(image_bytes))
        
        # Define requirements based on exam and type
        requirements = {
            'dimensions': '200x250' if image_type == 'photo' else '140x60',
            'format': 'JPEG',
            'size': '20KB-50KB' if image_type == 'photo' else '10KB-20KB',
            'background': 'White'
        }
        
        # Process image based on type
        if image_type == 'photo':
            processed_image = process_photo(image, requirements)
        else:  # signature
            processed_image = process_signature(image, requirements)
        
        # Convert to base64 for response
        buffer = io.BytesIO()
        processed_image.save(buffer, format='JPEG', quality=85, optimize=True)
        processed_image_data = base64.b64encode(buffer.getvalue()).decode()
        
        return jsonify({
            'success': True,
            'processedImage': f'data:image/jpeg;base64,{processed_image_data}',
            'message': 'Image processed successfully'
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            file.save(filepath)
            
            return jsonify({
                'success': True,
                'filename': filename,
                'message': 'File uploaded successfully'
            })
        
        return jsonify({'error': 'Invalid file type'}), 400
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'PROJEXX API is running'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
