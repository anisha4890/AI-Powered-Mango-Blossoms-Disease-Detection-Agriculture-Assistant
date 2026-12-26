
# AI-Powered Mango Blossom Disease Detection & Agriculture Assistant

An AI-powered agriculture project designed to identify mango blossom diseases, analyze affected regions, and provide agriculture-related assistance using computer vision and intelligent question-answering techniques.

## Overview

Mango blossom diseases can affect flowering and ultimately reduce crop productivity. This project aims to support early disease identification through image-based analysis and an AI-assisted agricultural interface.

The system combines a Python-based backend with a React frontend to provide an integrated user experience.

## Key Features

- **Mango Blossom Disease Detection:** Identify disease conditions from mango blossom images.
- **Image Segmentation:** Identify affected regions within blossom images.
- **Affected Area Analysis:** Estimate the affected portion of the detected blossom region.
- **AI Agriculture Assistant:** Provide agriculture-related question-answering support.
- **Multilingual Support:** Includes translation-related backend functionality.
- **Performance Dashboard:** Dedicated interface for displaying model performance information.

## Disease Classes

The project dataset includes the following categories:

- Healthy
- Blossom Blight
- Powdery Mildew

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Computer Vision | YOLOv8 Segmentation, OpenCV |
| Frontend | React.js, Vite |
| Backend | Python |
| AI Assistant | Mamba LLM, RAG |
| Data Processing | NumPy, Pandas |
| Development Tools | Git, GitHub, VS Code |

## Project Structure

```text
AI-Powered-Mango-Blossoms-Disease-Detection-Agriculture-Assistant/
│
├── backend/
│   ├── app.py
│   ├── chatbot.py
│   ├── knowledge.py
│   ├── predict.py
│   ├── recommendation.py
│   ├── severity.py
│   ├── translator.py
│   ├── utils.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Detect.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── Performance.jsx
│   │   │   └── About.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/anisha4890/AI-Powered-Mango-Blossoms-Disease-Detection-Agriculture-Assistant.git
```

### 2. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

Run the backend entry point:

```bash
python app.py
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Project Pages

The frontend includes the following sections:

- **Home:** Introduction to the project.
- **Detection:** Mango blossom disease detection interface.
- **AI Assistant:** Agriculture-related conversational assistance.
- **Performance:** Model performance information.
- **About:** Project overview and details.

## Project Objective

The primary objective is to explore how computer vision, image segmentation, and AI-based assistance can contribute to smarter agricultural practices and support mango blossom disease identification.

## Future Scope

- Improve detection performance using larger and more diverse datasets.
- Enhance segmentation and affected-area estimation.
- Expand multilingual and voice-based agricultural assistance.
- Integrate weather-based insights and additional crop advisory features.
- Explore deployment on mobile platforms.

## Author

**Anisha Kumari**

Computer Science and Engineering

GitHub: [anisha4890](https://github.com/anisha4890)

---

*Developed as an AI-based agriculture project focused on mango blossom disease detection and intelligent agricultural assistance.*
