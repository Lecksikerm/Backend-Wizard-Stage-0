# 🚀 Name Classification API (Backend Wizards Stage 0)

A production-ready **Node.js REST API** that integrates with the **Genderize.io** service to classify names by gender and return a structured, processed response with confidence evaluation.

This project demonstrates **API integration**, **data processing**, **error handling**, and **clean backend architecture**.

---

## 📌 Features

* 🔗 External API integration (Genderize.io)
* ⚙️ Data transformation and normalization
* ✅ Confidence evaluation logic
* 🧠 Edge case handling (null predictions, invalid inputs)
* 🌐 CORS enabled (`Access-Control-Allow-Origin: *`)
* 🕒 Dynamic timestamp generation (UTC, ISO 8601)
* 📦 Clean project structure (controller + routes pattern)
* 🚀 Ready for deployment (Railway, Vercel, etc.)

---

## 🛠 Tech Stack

* Node.js
* Express.js
* JavaScript (ES6)
* Genderize API

---

## 📡 API Endpoint

### Classify Name

GET /api/classify?name={name}

### Example Request

GET /api/classify?name=john

---

## ✅ Success Response (200)

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 1,
    "sample_size": 2692560,
    "is_confident": true,
    "processed_at": "2026-04-15T12:00:00.000Z"
  }
}
```

---

## ❌ Error Responses

### Missing or Empty Name (400)

```json
{
  "status": "error",
  "message": "Missing or empty name parameter"
}
```

### Invalid Type (422)

```json
{
  "status": "error",
  "message": "name is not a string"
}
```

### No Prediction Available (422)

```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

### Upstream/API Failure (502)

```json
{
  "status": "error",
  "message": "Failed to fetch data from upstream service"
}
```

### Server Error (500)

```json
{
  "status": "error",
  "message": "Internal server error"
}
```

---

## 🧠 Processing Logic

The API processes raw data from Genderize.io and applies custom business rules:

* `count` → renamed to `sample_size`
* `is_confident` is `true` only when:

  * `probability >= 0.7`
  * `sample_size >= 100`
* `processed_at` is generated dynamically using:

```js
new Date().toISOString()
```

---

## ⚠️ Edge Case Handling

* Returns error if:

  * `gender === null`
  * `count === 0`
* Handles:

  * Missing query parameters
  * Empty input
  * Invalid data types
  * External API failures

---

## 🧪 Local Setup

### 1. Clone the repo

```bash
git clone https://git@github.com:Lecksikerm/Backend-Wizard-Stage-0
cd backend-wizards-stage0-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the server

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 🧪 Testing

### Browser / Postman

```
http://localhost:5000/api/classify?name=john
```

### cURL

```bash
curl "http://localhost:5000/api/classify?name=john"
```

---

## 🌍 Deployment

This API can be deployed on:

* Railway (recommended)
* Vercel (serverless setup required)
* Heroku
* AWS

---

## 📁 Project Structure

```
src/
├── app.js
├── server.js
├── routes/
│   └── classifyRoutes.js
└── controllers/
    └── classifyController.js
```

---

## 🎯 What This Project Demonstrates

* Clean backend architecture
* API integration skills
* Real-world data processing
* Robust error handling
* Production-ready coding practices

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Kareem Idris**

* GitHub: https://github.com/Lecksikerm
* Email: idrisolalekann@gmail.com

---

## ⭐ Final Note

This project was built as part of a backend assessment and reflects strong fundamentals in:

* API design
* Data handling
* Backend engineering best practices

