from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
import os
import json

app = Flask(__name__)
CORS(app)

# Global variables for model and scaler
model = None
scaler = None
model_metrics = {}
dataset_stats = {}

def train_model():
    """Train the house price prediction model using Linear Regression for reliability."""
    global model, scaler, model_metrics, dataset_stats
    
    # Load dataset
    csv_path = os.path.join(os.path.dirname(__file__), 'Housing.csv')
    df = pd.read_csv(csv_path)
    
    # Store dataset statistics before encoding
    dataset_stats = {
        'total_records': len(df),
        'price_min': int(df['price'].min()),
        'price_max': int(df['price'].max()),
        'price_mean': int(df['price'].mean()),
        'area_min': int(df['area'].min()),
        'area_max': int(df['area'].max()),
        'area_mean': int(df['area'].mean()),
        'bedrooms_range': [int(df['bedrooms'].min()), int(df['bedrooms'].max())],
        'bathrooms_range': [int(df['bathrooms'].min()), int(df['bathrooms'].max())],
        'stories_range': [int(df['stories'].min()), int(df['stories'].max())],
        'parking_range': [int(df['parking'].min()), int(df['parking'].max())],
    }
    
    # Binary encoding
    binary_cols = ['mainroad', 'guestroom', 'basement', 'hotwaterheating', 'airconditioning', 'prefarea']
    df[binary_cols] = df[binary_cols].replace({'yes': 1, 'no': 0})
    
    # Ordinal encoding
    df['furnishingstatus'] = df['furnishingstatus'].replace({'furnished': 0, 'semi-furnished': 1, 'unfurnished': 2})
    
    # Feature & target split
    X = df.drop('price', axis=1)
    y = df['price']
    
    # Scale features  
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)
    
    # Use Linear Regression for fast, reliable predictions
    model = LinearRegression()
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    model_metrics = {
        'mse': round(float(mse), 2),
        'rmse': round(float(np.sqrt(mse)), 2),
        'r2_score': round(float(r2), 4),
        'train_samples': len(X_train),
        'test_samples': len(X_test),
        'features': list(X.columns),
    }
    
    print(f"Model trained successfully! R²={r2:.4f}, RMSE={np.sqrt(mse):.2f}")

# Train model on startup
train_model()

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict house price based on input features."""
    try:
        data = request.get_json()
        
        # Extract features in the correct order
        features = {
            'area': float(data.get('area', 5000)),
            'bedrooms': int(data.get('bedrooms', 3)),
            'bathrooms': int(data.get('bathrooms', 1)),
            'stories': int(data.get('stories', 1)),
            'mainroad': int(data.get('mainroad', 1)),
            'guestroom': int(data.get('guestroom', 0)),
            'basement': int(data.get('basement', 0)),
            'hotwaterheating': int(data.get('hotwaterheating', 0)),
            'airconditioning': int(data.get('airconditioning', 0)),
            'parking': int(data.get('parking', 0)),
            'prefarea': int(data.get('prefarea', 0)),
            'furnishingstatus': int(data.get('furnishingstatus', 1)),
        }
        
        # Create DataFrame with proper column order
        input_df = pd.DataFrame([features])
        
        # Scale features
        input_scaled = scaler.transform(input_df)
        
        # Predict
        prediction = model.predict(input_scaled)[0]
        predicted_price = max(0, round(float(prediction), 2))
        
        return jsonify({
            'success': True,
            'predicted_price': predicted_price,
            'formatted_price': f"₹{predicted_price:,.0f}",
            'input_features': features,
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/model-info', methods=['GET'])
def model_info():
    """Return model metrics and dataset statistics."""
    return jsonify({
        'success': True,
        'metrics': model_metrics,
        'dataset_stats': dataset_stats,
    })

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok', 'model_loaded': model is not None})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
