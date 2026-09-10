const otpStore = new Map();
const sessions = new Map();

function requireAuth(req, res, next) {
    const header = req.headers["authorization"] || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token || !sessions.has(token)) {
        return res.status(401).json({ success: false, error: "Not logged in" });
    }

    req.user = sessions.get(token);
    next();
}

function requireRole(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json({ success: false, error: "Not authorized" });
        }
        next();
    };
}

module.exports = { otpStore, sessions, requireAuth, requireRole };
