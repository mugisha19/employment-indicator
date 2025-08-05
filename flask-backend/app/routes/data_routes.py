from flask import Blueprint, request, jsonify, current_app
import os
from werkzeug.utils import secure_filename
from app.services.data_service import process_dataset, get_dataset_info

data_bp = Blueprint('data', __name__)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in current_app.config['ALLOWED_EXTENSIONS']

@data_bp.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Process the dataset
        processed_file_path, metadata = process_dataset(filepath)
        
        return jsonify({
            'message': 'File uploaded and processed successfully',
            'filename': filename,
            'processed_file': os.path.basename(processed_file_path),
            'metadata': metadata
        }), 200
    
    return jsonify({'error': 'File type not allowed'}), 400

@data_bp.route('/datasets', methods=['GET'])
def get_datasets():
    uploads_dir = current_app.config['UPLOAD_FOLDER']
    processed_dir = current_app.config['PROCESSED_FOLDER']
    
    uploaded_files = [f for f in os.listdir(uploads_dir) if os.path.isfile(os.path.join(uploads_dir, f))]
    processed_files = [f for f in os.listdir(processed_dir) if os.path.isfile(os.path.join(processed_dir, f))]
    
    return jsonify({
        'uploaded_files': uploaded_files,
        'processed_files': processed_files
    }), 200

@data_bp.route('/dataset/<filename>', methods=['GET'])
def get_dataset(filename):
    processed_path = os.path.join(current_app.config['PROCESSED_FOLDER'], filename)
    
    if not os.path.exists(processed_path):
        return jsonify({'error': 'Dataset not found'}), 404
    
    info = get_dataset_info(processed_path)
    
    return jsonify(info), 200