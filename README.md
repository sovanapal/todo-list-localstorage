
# To-Do List with LocalStorage
# Interactive To-Do List with LocalStorage

A simple and responsive To-Do List application built using HTML, CSS and JavaScript.

## Features

- Add new tasks.
- Mark tasks as completed.
- Undo completed tasks.
- Delete tasks.
- Filter tasks by All, Active and Done.
- Clear completed tasks.
- Display the remaining task count.
- Automatically save tasks using LocalStorage.
- Keep tasks after reloading the page.
- Responsive design for mobile and desktop.
- Dark mode support based on device settings.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser LocalStorage

## Project Structure

- index.html
- style.css
- app.js
- README.md

## How It Works

The application stores all tasks in a JavaScript array.

When a task is added, completed or deleted, the save function uses JSON.stringify() to convert the task array into text and stores it in LocalStorage.

When the application starts, the load function uses JSON.parse() to retrieve the saved tasks.

The render function updates the task list whenever something changes.

## How to Run

1. Download or clone this repository.
2. Open index.html in a web browser.
3. Start adding your tasks.

## Author

Created as Project 02 – Full Stack Web Development.
