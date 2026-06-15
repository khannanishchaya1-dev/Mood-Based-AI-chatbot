# 🤖 Mood-Based AI Chatbot

A simple AI chatbot built with **JavaScript**, **Node.js**, **Express**, **LangChain**, and **Mistral AI**.

The chatbot can switch between different personalities (moods) and respond accordingly:

* 😂 Funny Mode
* 😢 Sad Mode
* 😡 Angry Mode

Users can interact with the chatbot through a modern web interface while maintaining conversation history throughout the session.

---

## 🚀 Features

* Real-time AI chat using Mistral AI
* Multiple chatbot personalities
* Conversation memory
* Express.js backend API
* Beautiful responsive UI
* Reset conversation support
* Built using LangChain

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* Vanilla JavaScript

### Backend

* Node.js
* Express.js

### AI

* Mistral AI
* LangChain

---

## 📂 Project Structure

```bash
Chatbot/
│
├── public/
│   ├── index.html
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone <your-repository-url>
cd Chatbot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a `.env` file:

```env
MISTRAL_API_KEY=your_api_key_here
```

### 4. Start Server

```bash
node server.js
```

Server will run on:

```text
http://localhost:3000
```

---

## 🎭 Available Modes

### Funny Mode

Responds with humor and witty answers.

### Sad Mode

Responds in a melancholic and emotional tone.

### Angry Mode

Responds in a grumpy but respectful manner.

---

## 🧠 How It Works

1. User sends a message from the frontend.
2. Express API receives the request.
3. LangChain sends conversation history to Mistral AI.
4. Mistral generates a response based on the selected mood.
5. Response is displayed in the chat interface.

---

## 📸 Demo

Example:

**Funny Mode**

User:

```text
Tell me a joke
```

Bot:

```text
Why don't programmers like nature?
Too many bugs.
```

---

## 📚 What I Learned

* Building AI applications with JavaScript
* Integrating Mistral AI APIs
* Using LangChain chat models
* Managing conversation history
* Creating REST APIs with Express
* Building interactive chat interfaces

---

## 🔮 Future Improvements

* User authentication
* Multiple chat sessions
* Database storage
* Streaming responses
* Voice input/output
* Additional AI personalities
* RAG (Retrieval Augmented Generation)

---

## 👨‍💻 Author

Nishchaya

Built as my first Generative AI project while learning AI development with JavaScript.
