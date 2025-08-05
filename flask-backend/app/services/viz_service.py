import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os
import base64
from flask import current_app
from datetime import datetime

def generate_visualizations(dataset_path, viz_types):
    """Generate visualizations for the population dataset"""
    # Load the dataset
    df = pd.read_csv(dataset_path)
    
    # Create directory for visualizations if it doesn't exist
    viz_dir = os.path.join(current_app.config['PROCESSED_FOLDER'], 'visualizations')
    os.makedirs(viz_dir, exist_ok=True)
    
    # Generate timestamp for filenames
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    # Get numeric columns for visualizations
    numeric_cols = df.select_dtypes(include=['int64', 'float64']).columns.tolist()
    
    # Skip certain columns that might be IDs
    exclude_cols = ['Year Code', 'Area Code (M49)', 'Element Code', 'Item Code']
    numeric_cols = [col for col in numeric_cols if col not in exclude_cols]
    
    # Limit to first 5 numeric columns to avoid too many visualizations
    numeric_cols = numeric_cols[:5]
    
    results = []
    
    # Generate visualizations based on requested types
    for viz_type in viz_types:
        if viz_type == 'histogram' and numeric_cols:
            for col in numeric_cols:
                fig_path = create_histogram(df, col, viz_dir, timestamp)
                results.append({
                    'type': 'histogram',
                    'column': col,
                    'file_path': os.path.basename(fig_path),
                    'base64': fig_to_base64(fig_path)
                })
        
        elif viz_type == 'scatter' and len(numeric_cols) >= 2:
            # Create scatter plots for pairs of numeric columns
            for i in range(min(len(numeric_cols)-1, 2)):  # Limit to first 2 pairs
                x_col = numeric_cols[i]
                y_col = numeric_cols[i+1]
                fig_path = create_scatter_plot(df, x_col, y_col, viz_dir, timestamp)
                results.append({
                    'type': 'scatter',
                    'x_column': x_col,
                    'y_column': y_col,
                    'file_path': os.path.basename(fig_path),
                    'base64': fig_to_base64(fig_path)
                })
        
        elif viz_type == 'boxplot' and numeric_cols:
            for col in numeric_cols[:3]:  # Limit to first 3 columns
                fig_path = create_boxplot(df, col, viz_dir, timestamp)
                results.append({
                    'type': 'boxplot',
                    'column': col,
                    'file_path': os.path.basename(fig_path),
                    'base64': fig_to_base64(fig_path)
                })
        
        elif viz_type == 'correlation' and len(numeric_cols) >= 2:
            fig_path = create_correlation_heatmap(df[numeric_cols], viz_dir, timestamp)
            results.append({
                'type': 'correlation',
                'columns': numeric_cols,
                'file_path': os.path.basename(fig_path),
                'base64': fig_to_base64(fig_path)
            })
    
    return results

def create_histogram(df, column, viz_dir, timestamp):
    """Create a histogram for a numeric column"""
    plt.figure(figsize=(10, 6))
    sns.histplot(df[column].dropna(), kde=True)
    plt.title(f'Distribution of {column}')
    plt.xlabel(column)
    plt.ylabel('Frequency')
    plt.tight_layout()
    
    # Save the figure
    filename = f"histogram_{column.replace(' ', '_')}_{timestamp}.png"
    filepath = os.path.join(viz_dir, filename)
    plt.savefig(filepath)
    plt.close()
    
    return filepath

def create_scatter_plot(df, x_column, y_column, viz_dir, timestamp):
    """Create a scatter plot for two numeric columns"""
    plt.figure(figsize=(10, 6))
    sns.scatterplot(x=x_column, y=y_column, data=df)
    plt.title(f'{x_column} vs {y_column}')
    plt.xlabel(x_column)
    plt.ylabel(y_column)
    plt.tight_layout()
    
    # Save the figure
    filename = f"scatter_{x_column.replace(' ', '_')}_vs_{y_column.replace(' ', '_')}_{timestamp}.png"
    filepath = os.path.join(viz_dir, filename)
    plt.savefig(filepath)
    plt.close()
    
    return filepath

def create_boxplot(df, column, viz_dir, timestamp):
    """Create a boxplot for a numeric column"""
    plt.figure(figsize=(10, 6))
    sns.boxplot(y=column, data=df)
    plt.title(f'Boxplot of {column}')
    plt.ylabel(column)
    plt.tight_layout()
    
    # Save the figure
    filename = f"boxplot_{column.replace(' ', '_')}_{timestamp}.png"
    filepath = os.path.join(viz_dir, filename)
    plt.savefig(filepath)
    plt.close()
    
    return filepath

def create_correlation_heatmap(df, viz_dir, timestamp):
    """Create a correlation heatmap for numeric columns"""
    plt.figure(figsize=(12, 10))
    corr = df.corr()
    sns.heatmap(corr, annot=True, cmap='coolwarm', fmt=".2f", linewidths=0.5)
    plt.title('Correlation Heatmap')
    plt.tight_layout()
    
    # Save the figure
    filename = f"correlation_heatmap_{timestamp}.png"
    filepath = os.path.join(viz_dir, filename)
    plt.savefig(filepath)
    plt.close()
    
    return filepath

def fig_to_base64(fig_path):
    """Convert a figure to base64 encoding for embedding in HTML/JSON"""
    with open(fig_path, "rb") as image_file:
        encoded_string = base64.b64encode(image_file.read()).decode('utf-8')
    return encoded_string

def save_power_bi_file(file, filename):
    """Save uploaded Power BI file"""
    # Create directory for Power BI files if it doesn't exist
    powerbi_dir = os.path.join(current_app.config['PROCESSED_FOLDER'], 'powerbi')
    os.makedirs(powerbi_dir, exist_ok=True)
    
    # Save the file
    filepath = os.path.join(powerbi_dir, filename)
    file.save(filepath)
    
    return {
        'message': 'Power BI file uploaded successfully',
        'filename': filename,
        'file_path': filepath
    }