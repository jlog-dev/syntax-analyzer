FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Set environment variables to optimize Python behavior
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

# Install system dependencies only once
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    wget \
    && rm -rf /var/lib/apt/lists/*

# Copy only requirements first to leverage Docker’s cache
COPY requirements.txt .

# Install Python dependencies
RUN pip install -r requirements.txt

# Download language models and datasets at build time
RUN python -m spacy download en_core_web_sm \
    && python -c "import benepar; benepar.download('benepar_en3')" \
    && python -c "import nltk; nltk.download('punkt')"

# Copy the rest of the application code
COPY app ./app

# Environment for Flask
ENV FLASK_APP=app/main.py

# Expose port
EXPOSE 5001

# Use exec form for CMD (better signal handling)
CMD ["flask", "run", "--host=0.0.0.0", "--port=5001"]
