const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "notifications.json");

function ensureFile() {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]");
}

function readNotifications() {
    ensureFile();
    try {
        const raw = fs.readFileSync(DATA_FILE, "utf8");
        return raw.trim() ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function writeNotifications(arr) {
    ensureFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2));
}

function pushNotification({ type, landID, message, audience }) {
    const all = readNotifications();
    all.unshift({
        id: "NOTIF-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        type,          // "new_entry" | "status_change"
        landID,
        message,
        audience,      // "official"  OR  { ownerMobile: "9876543210" }
        read: false,
        createdAt: new Date().toISOString(),
    });
    writeNotifications(all);
}

module.exports = { readNotifications, writeNotifications, pushNotification };
