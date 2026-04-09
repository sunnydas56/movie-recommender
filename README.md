# 🎬 Movie Recommendation System

A full-stack Movie Recommendation System built using Machine Learning, FastAPI, and React.

---

## 🚀 Features

- 🔍 Search any movie
- 🎯 Get top 5 similar movie recommendations
- 🧠 Machine Learning model using NLP
- ⚡ FastAPI backend (REST API)
- 🎨 React frontend (Netflix-style UI)
- 🖼️ Movie posters using TMDB API

---

## 🛠️ Tech Stack

### Backend:
- Python
- Pandas, NumPy
- Scikit-learn
- FastAPI

### Frontend:
- React.js
- JavaScript (Fetch API)
- CSS (Custom styling)

### ML Concepts:
- NLP (Text Processing)
- CountVectorizer
- Cosine Similarity

---

## 📂 Project Structure
movie-recommender/
│
├── backend/
│ ├── model.py
│ ├── app.py
│
├── frontend/
│ ├── movie-ui/
│
├── data/
│ ├── tmdb_5000_movies.csv
│ ├── tmdb_5000_credits.csv



---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/movie-recommender.git
cd movie-recommender


API Endpoints
Get Recommendations
GET /recommend?movie=Avatar

How it Works
Movie data is cleaned and processed
Tags are created using genres, cast, keywords
CountVectorizer converts text into vectors
Cosine similarity finds similar movies
API returns top recommendations
