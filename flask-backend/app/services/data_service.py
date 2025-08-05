import pandas as pd
import numpy as np
import os
from flask import current_app
from datetime import datetime

def process_dataset(filepath):
    """
    Process the uploaded population dataset:
    1. Clean the data (handle missing values, inconsistent formats, outliers)
    2. Transform as needed
    3. Save the processed dataset
    4. Return metadata about the dataset
    """
    # Read the dataset based on file extension
    if filepath.endswith('.csv'):
        df = pd.read_csv(filepath)
    else:  # Excel file
        df = pd.read_excel(filepath)
    
    # Basic data cleaning
    # 1. Handle missing values
    df = handle_missing_values(df)
    
    # 2. Convert data types if needed
    df = convert_data_types(df)
    
    # 3. Handle outliers
    df = handle_outliers(df)
    
    # Generate a timestamp for the processed file
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = os.path.basename(filepath)
    base_name, ext = os.path.splitext(filename)
    processed_filename = f"{base_name}_processed_{timestamp}.csv"
    processed_filepath = os.path.join(current_app.config['PROCESSED_FOLDER'], processed_filename)
    
    # Save the processed dataset
    df.to_csv(processed_filepath, index=False)
    
    # Generate metadata
    metadata = {
        'rows': len(df),
        'columns': df.columns.tolist(),
        'dtypes': {col: str(df[col].dtype) for col in df.columns},
        'missing_values': df.isnull().sum().to_dict(),
        'summary_stats': get_summary_stats(df)
    }
    
    return processed_filepath, metadata

def handle_missing_values(df):
    """Handle missing values in the dataset"""
    # For numeric columns, fill with median
    numeric_cols = df.select_dtypes(include=['int64', 'float64']).columns
    for col in numeric_cols:
        df[col] = df[col].fillna(df[col].median())
    
    # For categorical columns, fill with mode
    categorical_cols = df.select_dtypes(include=['object']).columns
    for col in categorical_cols:
        df[col] = df[col].fillna(df[col].mode()[0] if not df[col].mode().empty else "Unknown")
    
    return df

def convert_data_types(df):
    """Convert data types if needed"""
    # Convert Year to int if it exists
    if 'Year' in df.columns:
        df['Year'] = pd.to_numeric(df['Year'], errors='coerce').fillna(0).astype(int)
    
    return df

def handle_outliers(df):
    """Handle outliers in numeric columns"""
    numeric_cols = df.select_dtypes(include=['int64', 'float64']).columns
    
    for col in numeric_cols:
        # Skip identifier columns
        if col not in ['Year', 'Year Code', 'Area Code (M49)', 'Element Code', 'Item Code']:
            # Use IQR method to identify outliers
            Q1 = df[col].quantile(0.25)
            Q3 = df[col].quantile(0.75)
            IQR = Q3 - Q1
            
            lower_bound = Q1 - 1.5 * IQR
            upper_bound = Q3 + 1.5 * IQR
            
            # Cap outliers instead of removing
            df[col] = np.where(df[col] < lower_bound, lower_bound, df[col])
            df[col] = np.where(df[col] > upper_bound, upper_bound, df[col])
    
    return df

def get_summary_stats(df):
    """Generate summary statistics for numeric columns"""
    numeric_cols = df.select_dtypes(include=['int64', 'float64']).columns
    summary = {}
    
    for col in numeric_cols:
        summary[col] = {
            'mean': float(df[col].mean()),
            'median': float(df[col].median()),
            'std': float(df[col].std()),
            'min': float(df[col].min()),
            'max': float(df[col].max())
        }
    
    return summary

def get_dataset_info(filepath):
    """Get information about a processed dataset"""
    df = pd.read_csv(filepath)
    
    info = {
        'filename': os.path.basename(filepath),
        'rows': len(df),
        'columns': df.columns.tolist(),
        'dtypes': {col: str(df[col].dtype) for col in df.columns},
        'head': df.head(5).to_dict(orient='records'),
        'summary_stats': get_summary_stats(df)
    }
    
    return info