import os
from pathlib import Path

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'population-analysis-secret-key'
    BASE_DIR = Path(__file__).resolve().parent.parent
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'app', 'static', 'uploads')
    PROCESSED_FOLDER = os.path.join(BASE_DIR, 'app', 'static', 'processed')
    MODEL_FOLDER = os.path.join(BASE_DIR, 'app', 'static', 'models')
    ALLOWED_EXTENSIONS = {'csv', 'xlsx', 'xls'}
    MAX_CONTENT_LENGTH = 200 * 1024 * 1024  # 200 MB max upload size