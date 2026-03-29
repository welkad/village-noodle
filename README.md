# Capstone: The Cook Nook
**A Web Application for Culinary Discovery and Sharing**

* **Project Title:** "The Cook Nook - A place to share recipes"
* **Completion Date:** Thursday, December 26, 2025
* **Instructor:** Brian Yu (brian@cs.harvard.edu)

---

## Distinctiveness and Complexity
The Cook Nook is a feature-rich recipe management platform that goes significantly beyond the requirements of a standard social networking application. Its complexity is defined by the following technical implementations:

* **Advanced Data Filtering:** Unlike a basic post-and-comment site, this application implements a multi-parameter search engine. Users can filter data based on relational categories including course type, difficulty levels, dietary restrictions, and preparation time.
* **Front-End Sophistication:** The project utilizes the **Intersection Observer API** to implement infinite scroll. This provides a modern user experience by asynchronously loading the next page of results as the user nears the bottom of the viewport, reducing initial load times and server strain.
* **Mobile-First Design:** The UI is engineered with custom CSS media queries and Bootstrap 5 to be fully responsive. A notable feature is the dynamic sidebar which automatically reconfigures into a bottom navigation bar for mobile devices to maximize screen real estate.
* **Comprehensive Media Handling:** The app manages user-uploaded images and provides fallback logic for recipes without photos, ensuring a consistent visual experience across the platform.

### What each file contains:
* **index.html**: The main landing page where users can view, share, like, and comment on recipes uploaded by others.
* **add_new.html**: A template created using **Django Crispy Forms** that allows logged-in users to upload new menu ideas or edit recipes they have created.
* **profile.html**: A personalized dashboard for users to display their recipes, upload new content, and follow or unfollow other chefs.
* **search.html**: A comprehensive interface to search for recipes based on specific criteria (e.g., difficulty, course type, and preparation time).
* **random.html**: A discovery page where random recipes are showcased for chefs looking for new ideas and inspiration.

### How to run the application:
* Users can register as a new user, log in, or browse anonymously. Note that certain features are restricted to authenticated users, such as adding or editing recipes.

### Additional information:
* While this project shares some thematic similarities with previous course submissions, it was designed to be a distinct, complex, and robust application. The effort required to implement the full scope of this website, from the multi-parameter search to the responsive UI, ensures that it stands out on its own, and as such, it should be considered a unique technical achievement.

---

## Project Structure
```
Capstone/
├── config/                                # Project configuration files
├── cooknook/                              # Main application logic
│   ├── migrations/                        # Database migration files
│   ├── static/                            # CSS, JS, and Images
│   │   ├── index.js
│   │   └── styles.css
│   └── templates/                         # HTML templates
│       ├── recipes/                       # Partial templates for recipe logic
│       │   ├── _recipe_items.html
│       │   ├── _recipe_list_wrapper.html
│       │   └── _recipe_detail.html
│       └── Views/                         # Main page views
│           ├── layout.html
│           ├── index.html
│           ├── search.html
│           ├── random.html
│           ├── add_new.html
│           └── profile.html
├── media/                                 # User-uploaded content
│   └── recipe_images/
├── manage.py                              # Django/Flask management script
└── requirements.txt                       # Project dependencies
```

# Technical Overview

## Layout & Navigation

- **layout.html**
  The master template that defines the document structure. Every other view extends this file to maintain a DRY (Don't Repeat Yourself) architecture.

- **navbar.html**
  Included within the layout to provide global navigation, including the dynamic sidebar/bottom-bar logic for mobile responsiveness.

## Core Functionality

- **index.html**
  The primary landing page. Acts as a container for the recipe feed, displaying interactive recipe cards with:
  - Title
  - Author
  - Description
  - Engagement buttons (Share, Comment, Like)

- **search.html**
  A dedicated interface for the multi-criteria search engine. Supports:
  - **Keywords**: Full-text search across titles and descriptions
  - **Course Types**:
    - Appetizers
    - Breakfast
    - Desserts
    - Dinner
    - Drinks
    - Lunch
    - Main
    - Salads
    - Sides
    - Snacks
    - Soups
  - **Difficulty & Time**:
    - Difficulty: Easy / Medium / Hard
    - Time: Integer-based filter for maximum prep time
  - **Dietary Restrictions**:
    - Dairy-free
    - Gluten-free
    - Nut-free
    - Vegan
    - Vegetarian

- **random.html**
  A discovery feature that fetches a single random recipe from the database, allowing users to find inspiration via a **“Fetch Another”** button.

- **profile.html**
  A comprehensive user dashboard displaying:
  - User statistics (post count, followers, following)
  - Conditional rendering using `request.user` to toggle between:
    - Public **View** mode
    - Private **Edit/Add** mode for the profile owner

## Content Creation & Management

- **add_new.html**
  Accessible only to authenticated users. Uses **Django Crispy Forms** to provide a polished, validated form experience for:
  - Ingredients
  - Instructions
  - Category badges
  - Image uploads

## Template Partials (Components)

- **_recipe_list_wrapper.html**
  A logic-heavy partial that serves as the container for the recipe feed. Responsibilities include:
  - Handling empty states (e.g., “No recipes found”)
  - Managing pagination counts

- **_recipe_items.html**
  A reusable recipe card component with conditional rendering to show **Edit/Delete** controls only when the logged-in user is the recipe author.

- **_recipe_detail.html**
  The full-page view for a single recipe. Organizes complex data into a structured, readable format:
  - Ingredients list
  - Step-by-step instructions
  - Category and dietary badges
