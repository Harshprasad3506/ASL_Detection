"""ASL Detection Package Setup."""

from setuptools import setup, find_packages

setup(
    name="asl_detection",
    version="1.0.0",
    description="Realtime American Sign Language (ASL) Detection and Classification API Backend",
    author="AI/ML Engineering Team",
    packages=find_packages(),
    python_requires=">=3.8",
    install_requires=[
        "fastapi>=0.100.0",
        "uvicorn>=0.22.0",
        "pydantic>=2.0.0",
        "tensorflow>=2.12.0",
        "opencv-python>=4.7.0",
        "numpy>=1.24.0",
        "pillow>=9.5.0",
        "python-multipart>=0.0.6",
        "scikit-learn>=1.2.0",
        "h5py>=3.8.0",
    ],
)