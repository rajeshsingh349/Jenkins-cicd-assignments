
# Use the official Python 3.12 slim image
FROM python:3.12-slim

# Set the working directory
WORKDIR /app

# Copy dependency file
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy Flask application
COPY app.py .

# Expose Flask port
EXPOSE 5000

# Start Flask application
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
