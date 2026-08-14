from fastapi import FastAPI
import pickle
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
from model import new_df, similarity
import requests




app = FastAPI()

# load data (temporary direct import)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Movie Recommendation API Running 🚀"}

@app.get("/recommend")
def recommend(movie: str):
    try:
        movie_index = new_df[new_df['title'] == movie].index[0]
        distances = similarity[movie_index]

        movies_list = sorted(list(enumerate(distances)), reverse=True, key=lambda x: x[1])[1:6]

        recommended = []
        for i in movies_list:
            recommended.append(new_df.iloc[i[0]].title)

        return {"recommendations": recommended}

    except:
        return {"error": "Movie not found"}
    



API_KEY = "45c1e79befa137e28b9990e0d087d769"

def fetch_poster(movie_name):
    url = f"https://api.themoviedb.org/3/search/movie?api_key={API_KEY}&query={movie_name}"
    data = requests.get(url).json()

    try:
        poster_path = data['results'][0]['poster_path']
        if poster_path:
            return f"https://image.tmdb.org/t/p/w500{poster_path}"
        else:
            return "https://via.placeholder.com/300x450?text=No+Image"
    except:
        return "https://via.placeholder.com/300x450?text=Not+Found"

@app.get("/recommend")
def recommend(movie: str):
    try:
        movie_index = new_df[new_df['title'] == movie].index[0]
        distances = similarity[movie_index]

        movies_list = sorted(list(enumerate(distances)), reverse=True, key=lambda x: x[1])[1:6]

        recommended = []
        for i in movies_list:
            title = new_df.iloc[i[0]].title
            poster = fetch_poster(title)

            recommended.append({
                "title": title,
                "poster": poster
            })

        return {"recommendations": recommended}

    except:
        return {"error": "Movie not found"}


# <h1>hey my name is Sunny</h1>