# todo-list-localstorage
# To-Do List with LocalStorage

A simple task manager built with HTML, CSS and JavaScript.

## Live app
https://github.com/sovanapal/todo-list-localstorage

## Features
- Add, complete and delete tasks
- Filter by All, Active and Done
- Remaining tasks counter
- Clear completed tasks
- Tasks stay after page reload

## How data is saved
Tasks are stored in an array. save() converts it to text with JSON.stringify and saves it in localStorage. load() reads it back with JSON.parse inside try/catch, so bad data never breaks the page.
