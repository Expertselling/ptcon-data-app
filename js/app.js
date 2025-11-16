/*
 * Client-side application for capturing property team project data.
 * Supports user registration, login, and storing project entries
 * with all required fields. Data is stored in the browser's
 * localStorage and keyed per user, so no server is required.
 */

// -------- User management --------
function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function registerUser(username, fullName, password) {
    const users = getUsers();
    if (users.some(u => u.username === username)) {
        return false;
    }
    users.push({ username, fullName, password });
    saveUsers(users);
    localStorage.setItem('loggedInUser', username);
    return true;
}

function loginUser(username, password) {
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        localStorage.setItem('loggedInUser', username);
        return true;
    }
    return false;
}

function logoutUser() {
    localStorage.removeItem('loggedInUser');
}

function getCurrentUser() {
    return localStorage.getItem('loggedInUser');
}

function requireLogin() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// -------- Entry management for property team projects --------

// Retrieve entries (array of objects) for the current user
function getEntries(username) {
    const data = localStorage.getItem('ptEntries_' + username);
    return data ? JSON.parse(data) : [];
}

// Save entries array for the current user
function saveEntries(username, entries) {
    localStorage.setItem('ptEntries_' + username, JSON.stringify(entries));
}