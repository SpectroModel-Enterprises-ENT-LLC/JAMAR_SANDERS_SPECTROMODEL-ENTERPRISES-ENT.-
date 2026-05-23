Hit Song Prediction Model Procedure

1. Sign Up and Setup for APIs and Machine Learning Platforms

1.1 API Access Setup for Data Collection

	•	Platforms: Genius API, Spotify API, OpenSMILE, Million Song Dataset, LyricFind, Billboard API. (https://archive.ics.uci.edu/datasets?search=FMA:%20A%20Dataset%20For%20Music%20Analysis) 
	•	Procedure:
	•	1.1.1 Genius API:
	•	Sign up at Genius API.
	•	Generate an API token by creating a new application under your profile.
	•	1.1.2 Spotify API:
	•	Sign up at Spotify Developer.
	•	Create an app and get your client ID and secret.
	•	1.1.3 OpenSMILE:
	•	Download and install OpenSMILE from the official website.
	•	Configure the tool for extracting vocal features.
	•	1.1.4 Million Song Dataset:
	•	Access and download the dataset from the Million Song Dataset.
	•	1.1.5 Billboard API:
	•	Sign up for access to the Billboard API.
	•	Retrieve API keys.

1.2 Machine Learning and Cloud Platforms Setup

	•	Platforms: Google Cloud, AWS, or Azure for hosting models; Jupyter Notebooks for coding.
	•	Procedure:
	•	1.2.1 Google Colab or Jupyter Notebooks:
	•	Set up Google Colab or install Jupyter Notebook.
	•	Install relevant Python libraries (e.g., numpy, pandas, tensorflow, scikit-learn).
	•	1.2.2 Google Cloud / AWS / Azure:
	•	Sign up for Google Cloud (https://cloud.google.com/) or AWS (https://aws.amazon.com/).
	•	Create a virtual machine (VM) for deep learning using TensorFlow or PyTorch.
	•	Configure the environment to handle large datasets using Google Storage or S3 Buckets.
Mistakes to Avoid:
	•	API Rate Limits: Ensure you’re aware of API rate (daily quota: may need subscription for more quota or project will be slowed by months) limits for Genius, Spotify, etc. Use backoff algorithms to avoid overloading the APIs.
	•	Environment Setup: Incorrect Python environment setups (e.g., missing packages) can cause runtime errors. Create a requirements.txt file with all necessary dependencies and use pip install -r requirements.txt.

2. Data Collection, Wrangling, and Organization

2.1 Collecting Lyrics Data

	•	Tools: Python (using requests or http.client libraries).
	•	Procedure:
	•	2.1.1 Write Python scripts to pull data from the Genius API and LyricFind API.

import requests
headers = {'Authorization': 'Bearer YOUR_API_TOKEN'}
response = requests.get('https://api.genius.com/songs/ID', headers=headers)
data = response.json()


	•	2.1.2 Extract lyrics, song titles, and artists, and save in CSV or JSON format.

import csv
with open('lyrics.csv', mode='w') as file:
    writer = csv.writer(file)
    writer.writerow(['Song Title', 'Artist', 'Lyrics'])
    for song in data['response']['songs']:
        writer.writerow([song['title'], song['primary_artist']['name'], song['lyrics']])



2.2 Collecting Audio Features

	•	Tools: spotipy (Python library for Spotify API), LibROSA for audio feature extraction.
	•	Procedure:
	•	2.2.1 Use the Spotify API to retrieve audio features like danceability, tempo, and loudness.

import spotipy
from spotipy.oauth2 import SpotifyClientCredentials
sp = spotipy.Spotify(auth_manager=SpotifyClientCredentials(client_id='YOUR_CLIENT_ID', client_secret='YOUR_CLIENT_SECRET'))
track = sp.audio_features('TRACK_ID')[0]
print(track['danceability'], track['tempo'], track['loudness'])

Aq22qa	]
	•	2.2.2 Extract features from raw audio files using LibROSA:

import librosa
y, sr = librosa.load('audio_file.mp3')
tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
chroma = librosa.feature.chroma_stft(y=y, sr=sr)


	•	2.2.3 Store extracted features in a structured DataFrame using pandas.

2.3 Vocal Features Extraction Using OpenSMILE

	•	Tools: OpenSMILE for vocal feature extraction.
	•	Procedure:
	•	2.3.1 Use OpenSMILE for features like pitch variation and vocal loudness.
	•	Create a configuration file in OpenSMILE to extract desired features (pitch, loudness, etc.).
	•	Run OpenSMILE on your dataset:

SMILExtract -C config/emobase.conf -I audio.wav -O output.csv
Mistakes to Avoid:
	•	Data Inconsistency: Always ensure that data from different APIs (e.g., lyrics vs. audio) matches correctly by song ID or track metadata.
	•	Format Issues: Inconsistent data formats (e.g., CSV vs. JSON) can cause issues in later steps. Standardize your format across all data sources (preferably CSV).

3. Data Cleaning, Preprocessing, and Wrangling

3.1 Cleaning Lyrics Data

	•	Tools: pandas, re (regular expressions for text cleaning).
	•	Procedure:
	•	3.1.1 Remove unwanted characters like punctuation and HTML tags from lyrics:

import re
clean_lyrics = re.sub(r'[^\w\s]', '', raw_lyrics)  # Remove punctuation
clean_lyrics = re.sub(r'<.*?>', '', clean_lyrics)  # Remove HTML tags


	•	3.1.2 Tokenize and lowercase the lyrics:

from nltk.tokenize import word_tokenize
tokens = word_tokenize(clean_lyrics.lower())
3.2 Preprocessing Audio Features

	•	Tools: scikit-learn for scaling and normalizing data.
	•	Procedure:
	•	3.2.1 Scale numeric features like tempo and loudness using StandardScaler:
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
scaled_features = scaler.fit_transform(audio_features)
Mistakes to Avoid:
	•	Data Leakage: Avoid using test data during preprocessing (e.g., scaling). Perform transformations only on training data, and apply the same transformations to test data.
	•	Null Values: Handle missing or null data before training (e.g., use imputation for missing audio features).
4. Feature Engineering and Model Training

4.1 Feature Engineering

	•	Tools: NLP libraries (spaCy, NLTK), scikit-learn.
	•	Procedure:
	•	4.1.1 Perform sentiment analysis on lyrics using spaCy or NLTK.

from textblob import TextBlob
sentiment = TextBlob(lyrics).sentiment.polarity  # Polarity ranges from -1 to 1


	•	4.1.2 Extract n-grams for rhyme scheme detection.

from sklearn.feature_extraction.text import CountVectorizer
vectorizer = CountVectorizer(ngram_range=(2,2))  # Bigrams
ngrams = vectorizer.fit_transform(lyrics)



4.2 Model Training

	•	Tools: scikit-learn, tensorflow, keras.
	•	Procedure:
	•	4.2.1 Split data into training and test sets using train_test_split.

from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(features, labels, test_size=0.2)


	•	4.2.2 Train a neural network using Keras for predicting hit songs:

from keras.models import Sequential
from keras.layers import Dense
model = Sequential()
model.add(Dense(64, input_dim=X_train.shape[1], activation='relu'))
model.add(Dense(1, activation='sigmoid'))
model.compile(loss='binary_crossentropy', optimizer='adam', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=10, batch_size=32)
Mistakes to Avoid:

	•	Overfitting: Prevent overfitting using regularization (L2) or dropout layers in neural networks.
	•	Imbalanced Data: If the dataset is imbalanced (few hit songs), use oversampling (SMOTE) or class weights to adjust the model.

5. Evaluation and Deployment
5.1 Model Evaluation

	•	Tools: scikit-learn for metrics like accuracy, precision, and recall.
	•	Procedure:
	•	5.1.1 Evaluate the model on the test set:

from sklearn.metrics import accuracy_score, confusion_matrix
y_pred = model.predict(X_test)
print(accuracy_score(y_test, y_pred))



5.2 Deployment

	•	Tools: Flask/Django for deploying the model on a web platform.
	•	Procedure:
	•	5.2.1 Export the trained model using TensorFlow Serving or Flask API.
	•	5.2.2 Integrate the API with a frontend interface to take new song input and predict its likelihood of being a hit.
Final Note: Mistakes to Avoid

	•	APIs Overuse: Use API calls efficiently to avoid exceeding rate limits. Cache results where possible.
	•	Version Control: Use Git for tracking changes in code and models to avoid loss of progress.

This guide should allow you to complete the project successfully with minimal errors and an organized workflow.

Create music and songs and load it into the hit song prediction model and get a percentage and approximation of my accuracy and precision to determine how close my song is to a global smash. Take the advice of the computer and continue to edit and reupload until it matches 100%. Use melodies and harmonies for this more often. 

## Running the app

```bash
npm install
npm run dev
```

## Building the app

```bash
npm run build
```

For more information and support, please contact Base44 support at app@base44.com.
# Screenshots

![Screenshot](media/Screenshot%202026-03-04%20184523.png)

![Screenshot](media/Screenshot%202026-04-19%20142117.png)

![Screenshot](media/Screenshot%202026-04-19%20142139.png)

![Screenshot](media/Screenshot%202026-05-06%20232743.png)

![Screenshot](media/Screenshot%202026-05-06%20233121.png)

![Screenshot](media/Screenshot%202026-05-07%20090322.png)

![Screenshot](media/Screenshot%202026-05-07%20090341.png)

![Screenshot](media/Screenshot%202026-05-08%20132556.png)

![Screenshot](media/Screenshot%202026-05-17%20115737.png)

![Screenshot](media/Screenshot%202026-05-17%20115754.png)

![Screenshot](media/Screenshot%202026-05-17%20115808.png)

![Screenshot](media/Screenshot%202026-05-18%20232305.png)

