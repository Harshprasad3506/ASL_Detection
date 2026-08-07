# 🤟 SignAI — AI-Powered Sign Language Communication Platform

[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg?style=flat&logo=FastAPI&logoColor=white)](https://fastapi.tiangolo.com)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.0+-EE4C2C.svg?style=flat&logo=PyTorch&logoColor=white)](https://pytorch.org)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB.svg?style=flat&logo=React&logoColor=black)](https://react.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4.svg?style=flat&logo=Tailwind-CSS&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An enterprise-grade, full-stack AI application for real-time American Sign Language (ASL) fingerspelling detection, letter-to-word continuous formation, text-to-ASL animation, speech-to-ASL transcription, and platform analytics.

Built for **Final Year Engineering Projects**, **Research Demonstrations**, and **Production Deployment**.

---

## 🌟 Key Features

### 1. 📹 Real-Time Live Webcam Detection
- **Sub-100ms Inference**: Frame processing pipeline receiving 64×64 images from browser canvas.
- **Temporal Debouncing**: Majority-voting buffer across 15 frames filters out noisy transition gestures.
- **Dynamic HUD**: Real-time FPS counter, API latency (ms), confidence ring, and status badges.

### 2. 📝 Continuous Letter to Word Formation
- **Buffer Management**: Automatically queues stable predictions into words.
- **Pause Detection**: 1.5-second gesture pause automatically flushes current word into the sentence output.
- **Deduplication**: 800ms debounce timer prevents repeated accidental letter insertions.

### 3. 🎙️ Speech to ASL Pipeline
- **Real-Time Voice Input**: Converts spoken sentences into text via browser SpeechRecognition API.
- **Animated ASL Sequence**: Immediately translates transcribed words into sequential ASL sign animations.

### 4. 🔤 Text to ASL Animator
- **Interactive Controls**: Play, Pause, Replay, Next, Prev, Fullscreen, and Speed slider (0.5x–3.0x).
- **Preset Phrases**: Quick-start buttons for common phrases ("HELLO", "THANK YOU", etc.).

### 5. 📚 ASL Gesture Reference Library
- Complete interactive grid of all **29 ASL sign classes** (A–Z, Space, Delete, Nothing).
- Search, filter by category, and click to view expanded high-resolution sign detail modal.

### 6. 📊 Analytics & Telemetry Dashboard
- **Session Metrics**: Total predictions, average confidence %, words formed count, top letter.
- **Frequency Chart**: SVG-rendered top-letter distribution bar chart.
- **Backend Telemetry**: Real-time server uptime, server FPS, total frames processed, and model info.

### 7. 📜 Prediction Audit Trail & Export
- Search, filter (Camera vs Image Upload vs Favorites), and sort predictions.
- **Export Formats**: One-click download as **CSV**, **JSON**, or formatted **TXT Report**.

---

## 🛠️ Technology Stack

| Layer | Technology |
|:---|:---|
| **AI / Machine Learning** | Custom CNN, PyTorch, Keras / TensorFlow, OpenCV, NumPy |
| **Backend API** | FastAPI, Uvicorn, Pydantic v2, Python 3.10 |
| **Frontend Framework** | React 19, Vite, React Router DOM v7 |
| **Styling & Motion** | TailwindCSS v4, Framer Motion, Lucide Icons |
| **Voice & Speech** | Web Speech API (`SpeechRecognition`, `speechSynthesis`) |
| **Containerization** | Docker, Docker Compose, Nginx |

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.10+
- Node.js 18+ & npm

### 1. Clone & Setup Backend
```bash
git clone https://github.com/user/ASL-Detection.git
cd ASL-Detection

# Create virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
python main.py --server
```
Backend API will be running at `http://localhost:8000`. Interactive docs at `http://localhost:8000/docs`.

### 2. Setup Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
Frontend application will be accessible at `http://localhost:5173`.

---

## 🐳 Docker Deployment

To launch the full production stack using Docker Compose:

```bash
docker-compose up --build -d
```

- **Frontend App**: `http://localhost` (Port 80 via Nginx)
- **FastAPI API**: `http://localhost:8000`

---

## 📂 Project Architecture

```
ASL-Detection/
├── app/                        # FastAPI Backend Application
│   ├── api/                    # Route handlers (/health, /predict, /analytics)
│   ├── core/                   # Config, logging, exceptions
│   ├── models/                 # CNN Model loader & inference manager
│   ├── schemas/                # Pydantic request/response schemas
│   └── services/               # Preprocessing & Realtime stream debouncer
├── frontend/                   # React 19 + Vite Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI cards, panels, charts, modals
│   │   ├── context/            # AppContext, CameraContext, SpeechContext
│   │   ├── hooks/              # Custom hooks (scroll, counter, intersection)
│   │   ├── pages/              # 10 platform page views
│   │   └── services/           # Axios API client, Speech engine, Exporter
├── data/                       # Dataset training images
├── main.py                     # Entry point (CLI & server)
├── Dockerfile                  # Production backend container
├── Dockerfile.frontend         # Production Nginx frontend container
└── docker-compose.yml          # Multi-container orchestration
```

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for details.
