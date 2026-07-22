# 💪 Fit Plus - Fitness Management & Social Platform

Fit Plus is a full-stack fitness social platform where users can share workout and nutrition posts, interact through likes and comments, share posts with others, and manage their profiles. The system pairs a Spring Boot REST API with a React front end for a complete fitness community experience.

---

## 📱 Features

### 👤 User Features

* User Registration and Login (email/password)
* Google OAuth2 Login
* JWT-based Authentication
* View and Edit Profile
* View All Users
* Delete Account

### 📝 Post Features

* Create, Edit, and Delete Posts
* Upload Post Images
* Add Nutritional Details to Posts
* Post Types (e.g. workout, nutrition)
* Additional Custom Attributes per Post

### 💬 Social Interaction

* Comment on Posts
* Edit and Delete Comments
* View Comments by Post or by User
* Like and Unlike Posts
* Share Posts with Other Users

### 📤 Shared Posts

* Share Existing Posts
* View, Edit, and Delete Shared Posts

---

## 🛠️ Technologies Used

### Backend

* Java 11
* Spring Boot 2.5.5
* Spring Data MongoDB
* Spring Security + OAuth2 Client
* JWT (jjwt)
* MongoDB Atlas
* Maven

### Frontend

* React 18
* React Router DOM
* Tailwind CSS
* Headless UI
* Heroicons
* React Toastify

---

## 📂 Project Structure

```text
fitness-management-system/
│
├── fit-plus-backend/
│   ├── src/main/java/com/pafassigment/fitplus/
│   │   ├── entity/          
│   │   ├── resource/          
│   │   ├── service/         
│   │   ├── dao/              
│   │   ├── dto/               
│   │   ├── response_dtos/      
│   │   ├── security/           
│   │   ├── configuration/     
│   │   ├── exception/         
│   │   ├── enumeration/        
│   │   └── util/             
│   ├── src/main/resources/
│   │   └── application.yml   
│   └── pom.xml
│
└── fit-plus-frontend/
    ├── src/
    │   ├── pages/               
    │   ├── components/       
    │   ├── common/              
    │   ├── app/                 
    │   ├── constants/           
    │   ├── util/                 
    │   └── img/                  
    ├── public/
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Installation

### Prerequisites

* JDK 11 or later
* Maven
* Node.js and npm
* MongoDB Atlas account (or local MongoDB instance)
* Google Cloud project with OAuth2 credentials

### Clone Repository

```bash
git clone https://github.com/your-username/fitness-management-system.git
cd fitness-management-system
```

### Backend Setup

1. Navigate to the backend folder:

   ```bash
   cd fit-plus-backend
   ```

2. Configure `src/main/resources/application.yml` with your own values:

   ```yaml
   spring:
     data:
       mongodb:
         uri: <your-mongodb-connection-string>

     security:
       oauth2:
         client:
           registration:
             google:
               clientId: <your-google-client-id>
               clientSecret: <your-google-client-secret>
               redirectUri: "{baseUrl}/oauth2/callback/{registrationId}"
               scope:
                 - email
                 - profile
   app:
     auth:
       tokenSecret: <your-jwt-secret>
       tokenExpirationMsec: 5600000
     cors:
       allowedOrigins: http://localhost:3000,http://localhost:8080
     oauth2:
       authorizedRedirectUris:
         - http://localhost:3000/oauth2/redirect
   ```

   > ⚠️ **Never commit real credentials.** Use environment variables or a `.gitignore`d config file, and rotate any secrets that were previously exposed.

3. Run the backend:

   ```bash
   ./mvnw spring-boot:run
   ```

   The API will start on `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend folder:

   ```bash
   cd fit-plus-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm start
   ```

   The app will start on `http://localhost:3000`.

---

## 🔑 API Overview

### Auth (`/auth`)

* `POST /auth/login` — Log in a user
* `POST /auth/signup` — Register a new user

### Users (`/user`)

* `GET /user/me` — Get current user profile
* `GET /user/all` — Get all users
* `PUT /user/edit/{id}` — Update user profile
* `DELETE /user/delete/{id}` — Delete a user account

### Posts (`/api/v1/posts`)

* `GET /` — Get all posts
* `GET /{postId}` — Get a post by ID
* `POST /` — Create a post
* `PUT /{postId}` — Update a post
* `DELETE /{postId}` — Delete a post

### Comments (`/api/comments`)

* `GET /post/{postId}` — Get comments for a post
* `GET /user/{userId}` — Get comments by a user
* `POST /` — Add a comment
* `PUT /{id}` — Update a comment
* `DELETE /{id}/{userId}` — Delete a comment

### Likes (`/posts`)

* `POST /{postId}/likes` — Like a post
* `DELETE /likes/{likeId}` — Remove a like

### Shared Posts (`/api/v1/shared-posts`)

* `GET /` — Get all shared posts
* `GET /{id}` — Get a shared post by ID
* `POST /` — Share a post
* `PUT /{id}` — Update a shared post
* `DELETE /{id}` — Delete a shared post

---

## 🎯 Objectives

* Provide a social platform for fitness enthusiasts to share progress and content.
* Enable meaningful interaction through comments, likes, and shares.
* Support secure authentication via email/password and Google OAuth2.
* Offer a clean, responsive React interface for managing posts and profiles.

---

## 🔮 Future Enhancements

* Workout Plan Builder
* Progress Tracking & Analytics
* Direct Messaging Between Users
* Push Notifications
* Mobile App Version
* Personalized Nutrition Recommendations

---

## 📄 License

This project is developed for educational and academic purposes only.
