import pandas as pd
import numpy as np
import pickle
import os
import json
from datetime import datetime
from flask import current_app
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.metrics import mean_squared_error, r2_score, accuracy_score, precision_score, recall_score, f1_score
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

def train_model(dataset_path, target, features=None, model_type='regression'):
    """Train a machine learning model on population data"""
    # Load the dataset
    df = pd.read_csv(dataset_path)
    
    # If features not specified, use all columns except target
    if not features:
        features = [col for col in df.columns if col != target]
    
    # Check if target and features exist in the dataset
    if target not in df.columns and model_type != 'clustering':
        raise ValueError(f"Target column '{target}' not found in dataset")
    
    for feature in features:
        if feature not in df.columns:
            raise ValueError(f"Feature column '{feature}' not found in dataset")
    
    # Prepare X and y
    X = df[features]
    
    if model_type != 'clustering':
        y = df[target]
    
    # Identify numeric and categorical features
    numeric_features = X.select_dtypes(include=['int64', 'float64']).columns.tolist()
    categorical_features = X.select_dtypes(include=['object']).columns.tolist()
    
    # If we have no numeric features but are trying regression, raise a warning
    if not numeric_features and model_type in ['regression', 'classification']:
        raise ValueError("No numeric features found for modeling. Please select different features.")
    
    # Create preprocessing pipeline with better categorical handling
    preprocessor = create_preprocessor(numeric_features, categorical_features)
    
    # For clustering, we can proceed without a target
    if model_type == 'clustering':
        model, metrics = create_clustering_model(X, preprocessor)
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        model_name = f"kmeans_cluster_{timestamp}"
        
        # Save the model
        model_path = os.path.join(current_app.config['MODEL_FOLDER'], f"{model_name}.pkl")
        with open(model_path, 'wb') as f:
            pickle.dump(model, f)
        
        # Save model metadata
        metadata = {
            'name': model_name,
            'type': 'clustering',
            'features': features,
            'metrics': metrics,
            'created_at': timestamp,
            'dataset': os.path.basename(dataset_path)
        }
        
        metadata_path = os.path.join(current_app.config['MODEL_FOLDER'], f"{model_name}_metadata.json")
        with open(metadata_path, 'w') as f:
            json.dump(metadata, f)
        
        return metadata
    
    # For regression/classification, we need to split the data
    try:
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Choose model based on type
        if model_type == 'regression':
            model = create_regression_model(preprocessor)
            metric_names = ['mse', 'rmse', 'r2']
        elif model_type == 'classification':
            model = create_classification_model(preprocessor)
            metric_names = ['accuracy', 'precision', 'recall', 'f1']
        
        # Train the model
        model.fit(X_train, y_train)
        
        # Evaluate the model
        y_pred = model.predict(X_test)
        metrics = calculate_metrics(y_test, y_pred, model_type)
        
        # Generate a unique model name
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        model_name = f"{model_type}_{timestamp}"
        
        # Save the model
        model_path = os.path.join(current_app.config['MODEL_FOLDER'], f"{model_name}.pkl")
        with open(model_path, 'wb') as f:
            pickle.dump(model, f)
        
        # Create feature importance if available
        feature_importance = {}
        if hasattr(model[-1], 'feature_importances_'):
            if isinstance(model[-1], (RandomForestRegressor, RandomForestClassifier)):
                feature_importance = {feature: float(importance) for feature, importance 
                                    in zip(features, model[-1].feature_importances_)}
        
        # Save model metadata
        metadata = {
            'name': model_name,
            'type': model_type,
            'target': target,
            'features': features,
            'metrics': {name: metrics[i] for i, name in enumerate(metric_names)},
            'feature_importance': feature_importance,
            'created_at': timestamp,
            'dataset': os.path.basename(dataset_path)
        }
        
        metadata_path = os.path.join(current_app.config['MODEL_FOLDER'], f"{model_name}_metadata.json")
        with open(metadata_path, 'w') as f:
            json.dump(metadata, f)
        
        return metadata
    except Exception as e:
        # Add more detailed error message
        if "could not convert string" in str(e):
            raise ValueError(f"Error: Cannot convert text data to numbers. Make sure you're using numeric columns for modeling, or try clustering instead.")
        elif "numeric" in str(e):
            raise ValueError(f"Error: Selected columns contain non-numeric data that can't be used for this model type.")
        else:
            raise ValueError(f"Error training model: {str(e)}")

def create_preprocessor(numeric_features, categorical_features):
    """Create a column transformer for preprocessing with better categorical handling"""
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])
    
    # Only create categorical transformer if we have categorical features
    transformers = [('num', numeric_transformer, numeric_features)]
    
    if categorical_features:
        categorical_transformer = Pipeline(steps=[
            ('imputer', SimpleImputer(strategy='constant', fill_value='missing')),
            ('onehot', OneHotEncoder(handle_unknown='ignore', sparse_output=False))
        ])
        transformers.append(('cat', categorical_transformer, categorical_features))
    
    preprocessor = ColumnTransformer(
        transformers=transformers,
        remainder='drop'  # Drop other columns
    )
    
    return preprocessor
    """Create a column transformer for preprocessing"""
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])
    
    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='constant', fill_value='missing')),
        ('onehot', OneHotEncoder(handle_unknown='ignore'))
    ])
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features),
            ('cat', categorical_transformer, categorical_features)
        ],
        remainder='passthrough'
    )
    
    return preprocessor

def create_regression_model(preprocessor):
    """Create a regression model pipeline"""
    return Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', RandomForestRegressor(n_estimators=100, random_state=42))
    ])

def create_classification_model(preprocessor):
    """Create a classification model pipeline"""
    return Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('classifier', RandomForestClassifier(n_estimators=100, random_state=42))
    ])

def create_clustering_model(X, preprocessor):
    """Create a clustering model and evaluate it"""
    # Preprocess the data
    X_processed = preprocessor.fit_transform(X)
    
    # Find optimal number of clusters (example: 2-10 clusters)
    max_clusters = min(10, X.shape[0] // 5)  # At most 10 clusters or 1/5 of data points
    max_clusters = max(2, max_clusters)  # At least 2 clusters
    
    silhouette_scores = []
    for n_clusters in range(2, max_clusters + 1):
        kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
        cluster_labels = kmeans.fit_predict(X_processed)
        
        # Calculate silhouette score
        try:
            silhouette_avg = silhouette_score(X_processed, cluster_labels)
            silhouette_scores.append((n_clusters, silhouette_avg))
        except:
            # If silhouette score can't be calculated
            continue
    
    # Choose the best number of clusters
    if silhouette_scores:
        best_n_clusters = max(silhouette_scores, key=lambda x: x[1])[0]
    else:
        best_n_clusters = 3  # Default if no good clusters found
    
    # Train the final model
    final_model = KMeans(n_clusters=best_n_clusters, random_state=42, n_init=10)
    final_model.fit(X_processed)
    
    # Create pipeline for prediction
    model = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('clustering', final_model)
    ])
    
    # Calculate metrics
    labels = final_model.predict(X_processed)
    if len(set(labels)) > 1:  # More than one cluster
        silhouette = silhouette_score(X_processed, labels)
    else:
        silhouette = 0
    
    inertia = final_model.inertia_
    
    metrics = {
        'silhouette_score': float(silhouette),
        'inertia': float(inertia),
        'n_clusters': best_n_clusters
    }
    
    return model, metrics

def calculate_metrics(y_true, y_pred, model_type):
    """Calculate evaluation metrics based on model type"""
    if model_type == 'regression':
        mse = mean_squared_error(y_true, y_pred)
        rmse = np.sqrt(mse)
        r2 = r2_score(y_true, y_pred)
        return [float(mse), float(rmse), float(r2)]
    elif model_type == 'classification':
        # Convert predictions and true values to binary for metrics
        y_true_binary = (y_true > y_true.median()).astype(int)
        y_pred_binary = (y_pred > 0.5).astype(int)
        
        accuracy = accuracy_score(y_true_binary, y_pred_binary)
        precision = precision_score(y_true_binary, y_pred_binary, average='weighted', zero_division=0)
        recall = recall_score(y_true_binary, y_pred_binary, average='weighted', zero_division=0)
        f1 = f1_score(y_true_binary, y_pred_binary, average='weighted', zero_division=0)
        
        return [float(accuracy), float(precision), float(recall), float(f1)]

def make_prediction(model_name, input_data):
    """Make predictions using a trained model"""
    # Load the model
    model_path = os.path.join(current_app.config['MODEL_FOLDER'], f"{model_name}.pkl")
    if not os.path.exists(model_path):
        raise ValueError(f"Model {model_name} not found")
    
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    
    # Load metadata to get features
    metadata_path = os.path.join(current_app.config['MODEL_FOLDER'], f"{model_name}_metadata.json")
    if not os.path.exists(metadata_path):
        raise ValueError(f"Model metadata for {model_name} not found")
    
    with open(metadata_path, 'r') as f:
        metadata = json.load(f)
    
    # Create a DataFrame from input data
    features = metadata.get('features', [])
    
    # Check if all required features are provided
    for feature in features:
        if feature not in input_data:
            raise ValueError(f"Missing feature: {feature}")
    
    # Create input DataFrame
    input_df = pd.DataFrame([input_data])
    
    # Make prediction
    prediction = model.predict(input_df)
    
    # Convert to serializable format
    if metadata['type'] == 'clustering':
        result = int(prediction[0])
    else:
        result = float(prediction[0])
    
    return result

def get_available_models():
    """Get list of available trained models"""
    model_folder = current_app.config['MODEL_FOLDER']
    models = []
    
    for filename in os.listdir(model_folder):
        if filename.endswith('_metadata.json'):
            with open(os.path.join(model_folder, filename), 'r') as f:
                metadata = json.load(f)
                models.append(metadata)
    
    return models