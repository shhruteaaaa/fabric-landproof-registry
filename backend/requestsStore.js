const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "requests.json");

function ensureStore() {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, "[]");
    }
}

function readRequests() {
    ensureStore();
    const raw = fs.readFileSync(dataFile, "utf8").trim();
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

function writeRequests(arr) {
    ensureStore();
    fs.writeFileSync(dataFile, JSON.stringify(arr, null, 2));
}

module.exports = { readRequests, writeRequests };
