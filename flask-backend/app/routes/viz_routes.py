from flask import Blueprint, request, jsonify, current_app, send_file
import os
from werkzeug.utils import secure_filename
from app.services.viz_service import generate_visualizations, save_power_bi_file

viz_bp = Blueprint('visualization', __name__)

@viz_bp.route('/generate', methods=['POST'])
def generate_viz():
    data = request.json
    
    if not data or 'dataset' not in data:
        return jsonify({'error': 'Missing required parameter: dataset'}), 400
    
    dataset = data['dataset']
    viz_types = data.get('viz_types', ['histogram', 'scatter', 'boxplot', 'correlation'])
    
    # Check if dataset file exists
    dataset_path = os.path.join(current_app.config['PROCESSED_FOLDER'], dataset)
    if not os.path.exists(dataset_path):
        return jsonify({'error': 'Dataset not found'}), 404
    
    try:
        viz_results = generate_visualizations(dataset_path, viz_types)
        return jsonify({
            'message': 'Visualizations generated successfully',
            'visualizations': viz_results
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@viz_bp.route('/upload-powerbi', methods=['POST'])
def upload_powerbi():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if file and file.filename.endswith('.pbix'):
        filename = secure_filename(file.filename)
        result = save_power_bi_file(file, filename)
        return jsonify(result), 200
    
    return jsonify({'error': 'Invalid file format. Only .pbix files are allowed'}), 400

@viz_bp.route('/download/<filename>', methods=['GET'])
def download_viz(filename):
    """Download a visualization or Power BI file"""
    # Set the directory based on file extension
    if filename.endswith('.pbix'):
        file_path = os.path.join(current_app.config['PROCESSED_FOLDER'], 'powerbi', filename)
    else:
        file_path = os.path.join(current_app.config['PROCESSED_FOLDER'], 'visualizations', filename)
    
    if not os.path.exists(file_path):
        return jsonify({'error': 'File not found'}), 404
    
    return send_file(file_path, as_attachment=True)