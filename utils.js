const fs = require("fs");

// Load tasks
function loadTasks(tasks, dbFile = "data/tasks.json") {
    if (fs.existsSync(dbFile)) {
        const data = fs.readFileSync(dbFile, "utf-8") || "[]";
        tasks.push(...JSON.parse(data));
    }
}

// Save tasks
function saveTasks(tasks, dbFile = "data/tasks.json") {
    fs.writeFileSync(dbFile, JSON.stringify(tasks, null, 2));
}

// Load users
function loadUsers(users, dbFile = "data/users.json") {
    if (fs.existsSync(dbFile)) {
        const data = fs.readFileSync(dbFile, "utf-8") || "[]";
        users.push(...JSON.parse(data));
    }
}

// Save users
function saveUsers(users, dbFile = "data/users.json") {
    fs.writeFileSync(dbFile, JSON.stringify(users, null, 2));
}

// Save logged in user
function saveLoggedInUser(user, dbFile = "data/loggedInUser.json") {
    fs.writeFileSync(dbFile, JSON.stringify({
        username: user.username,
        email: user.email,
        role: user.role
    }, null, 2));
}

// Load logged in user
function loadLoggedInUser(dbFile = "data/loggedInUser.json") {
    if (fs.existsSync(dbFile)) {
        const data = fs.readFileSync(dbFile, "utf-8") || "";
        if (data.trim() === "" || data.trim() === "null") return null;
        return JSON.parse(data);
    }
    return null;
}

// Logout user (clear file)
function logoutUser(dbFile = "data/loggedInUser.json") {
    fs.writeFileSync(dbFile, "null");
}

module.exports = {
    loadTasks,
    saveTasks,
    loadUsers,
    saveUsers,
    saveLoggedInUser,
    loadLoggedInUser,
    logoutUser
};
