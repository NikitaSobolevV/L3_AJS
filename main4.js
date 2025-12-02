const API_URL = 'https://jsonplaceholder.typicode.com';

//a) Коллбэки
function getPosts(callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${API_URL}/posts`, true);
    xhr.onload = function() {
        const posts = JSON.parse(xhr.responseText);
        const sorted = posts.sort((a, b) => b.title.length - a.title.length);
        callback(sorted);
    };
    xhr.send();
}

function getComments(callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${API_URL}/comments`, true);
    xhr.onload = function() {
        const comments = JSON.parse(xhr.responseText);
        const sorted = comments.sort((a, b) => a.name.localeCompare(b.name));
        callback(sorted);
    };
    xhr.send();
}

//b) Промисы
function getUsers() {
    return fetch(`${API_URL}/users`)
        .then(response => response.json())
        .then(users => users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        })));
}

function getTodos() {
    return fetch(`${API_URL}/todos`)
        .then(response => response.json())
        .then(todos => todos.filter(todo => !todo.completed));
}

// c) Async/await
async function getPostsAsync() {
    const response = await fetch(`${API_URL}/posts`);
    const posts = await response.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
}

async function getCommentsAsync() {
    const response = await fetch(`${API_URL}/comments`);
    const comments = await response.json();
    return comments.sort((a, b) => a.name.localeCompare(b.name));
}

async function getUsersAsync() {
    const response = await fetch(`${API_URL}/users`);
    const users = await response.json();
    return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }));
}

async function getTodosAsync() {
    const response = await fetch(`${API_URL}/todos`);
    const todos = await response.json();
    return todos.filter(todo => !todo.completed);
}