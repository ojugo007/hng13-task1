
# 🧾 Stage 0 Task — Dynamic Profile API

## 📖 Overview

This is a simple **RESTful API** built for **HNG13 Stage 0** to demonstrate basic backend skills such as:

-   Building a Node.js/Express server
    
-   Consuming an external API
    
-   Returning structured JSON responses
    
-   Handling timestamps dynamically
    

The API returns your profile details (name, email, and stack), a **random cat fact** fetched from the [CatFact API](https://catfact.ninja/fact), and the exact **timestamp** of the request.

----------

## 🚀 Features

-   Returns your profile information
    
-   Fetches a random cat fact dynamically
    
-   Includes current timestamp in ISO format
    
-   Properly handles errors and invalid routes
    

----------

## 🧰 Technologies & Dependencies

Package

Purpose

**Node.js**

Runtime environment

**Express**

Web server framework

**Axios**

To consume the external CatFact API

**dotenv**

To manage environment variables

**express-rate-limit**

To prevent too much request to the endpoint

----------

## ⚙️ Installation & Setup

### 1. Clone the Repository

```
git clone https://github.com/ojugo007/hng13-task1.git 
```
```
cd hng13-task1
``` 

### 2. Install Dependencies

`npm install` 

### 3. Start the Server

`npm start` 

> The app will run by default on **[http://localhost:8080](http://localhost:8080)**

----------

## 🌐 Endpoint

### **GET /me**

#### Description

Fetches your personal information, a random cat fact, and the current timestamp.

#### Example Request

`GET http://localhost:8080/me` 

#### Example Successful Response (Status 200)

```
{  
	"status":  "success",  
	"user":  {  
		"email":  "silasojugo@gmail.com",  
		"name":  "Silas Ojugo",  
		"stack":  "Node/Express JS"  
	},  
	"timestamp":  "2025-10-09T18:32:12.456Z",  
	"fact":  "Cats sleep 70% of their lives." 
}
```

#### Example Error Response (Status 500)

```
{
    "status":  "error",  
    "message":  "Unable to fetch cat fact at this time" 
}
``` 

----------

## 🚧 Other Routes

### **GET /**

Returns a simple welcome message.

#### Example

`"Welcome to my HNG13 Task 1 API"` 

### **All Other Routes**

Returns a 404 error message in JSON format.

#### Example

```
{  
    "status":  "error",
    "message":  "The endpoint you are trying to access was not found"  
}
``` 

----------

## 🧪 Testing the API

You can test using:

-   **Postman**
    
-   **curl**
    
-   **Browser** (for GET requests)
    

Example using curl:

```
curl http://localhost:8080/me
``` 

----------

## 📁 Project Structure

```
hng13-task1/
│
├── app.js # Main application file 
├── package.json
├── .env  # (Optional) environment variables 
└── README.md` 
```
----------

## 🕒 Timestamp Format

-   Returned in **ISO 8601 format**
    
-   Example:
    

`"2025-10-09T18:32:12.456Z"` 

----------

## 🐾 External API Used

**CatFact API** — [https://catfact.ninja/fact](https://catfact.ninja/fact)  
Used to fetch a random cat fact with each request.

----------

## 🧑 Author

**Name:** Silas Ojugo  
**Email:** silasojugo@gmail.com  
**Stack:** Node.js / Express.js  
**Task:** HNG13 Stage 0 — Dynamic Profile API