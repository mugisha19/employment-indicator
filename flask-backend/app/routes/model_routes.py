from flask import Blueprint, request, jsonify, current_app
import os
import json
from app.services.model_service import train_model, make_prediction, get_available_models

model_bp = Blueprint('model', __name__)

@model_bp.route('/train', methods=['POST'])
def train():
    data = request.json
    
    if not data or 'dataset' not in data or 'target' not in data:
        return jsonify({'error': 'Missing required parameters: dataset and target'}), 400
    
    dataset = data['dataset']
    target = data['target']
    features = data.get('features', [])  # Optional
    model_type = data.get('model_type', 'regression')  # Default to regression
    
    # Check if dataset file exists
    dataset_path = os.path.join(current_app.config['PROCESSED_FOLDER'], dataset)
    if not os.path.exists(dataset_path):
        return jsonify({'error': 'Dataset not found'}), 404
    
    try:
        model_info = train_model(dataset_path, target, features, model_type)
        return jsonify({
            'message': 'Model trained successfully',
            'model_info': model_info
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@model_bp.route('/predict', methods=['POST'])
def predict():
    data = request.json
    
    if not data or 'model_name' not in data or 'input_data' not in data:
        return jsonify({'error': 'Missing required parameters: model_name and input_data'}), 400
    
    model_name = data['model_name']
    input_data = data['input_data']
    
    try:
        prediction = make_prediction(model_name, input_data)
        return jsonify({
            'prediction': prediction
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@model_bp.route('/models', methods=['GET'])
def list_models():
    try:
        models = get_available_models()
        return jsonify(models), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500