# Student Management App

A simple React app to add, view, search, edit and delete student information.

## Features

- Add a student (name, email, phone number, department)
- View all students in a table
- Search students by name
- Delete a student (with confirmation)
- Edit a student (bonus)
- Total student count (bonus)
- Data saved in LocalStorage (bonus)
- Form validation, including duplicate email check
- Responsive design for desktop, tablet and mobile

## Tech Stack

React, Vite and plain CSS.

## Run Locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

To create a production build, run `npm run build`.

## Project Structure

```
src/
  components/
    StudentForm.jsx     Add and edit form with validation
    StudentList.jsx     Student table
  hooks/
    useLocalStorage.js  Saves the student list in the browser
  App.jsx               Main state, search, save and delete logic
  index.css             Styles
  main.jsx              Entry point
```
