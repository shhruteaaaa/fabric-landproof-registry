const express = require("express");
const cors = require("cors");
const { execFile } = require("child_process");
const path = require("path");
const multer = require("multer");
const app = express();

app.use(cors());
app.use(express.json());

const { requireAuth, requireRole, otpStore, sessions } = require("./auth");
const { readRequests, writeRequests } = require("./requestsStore");
const { readNotifications, writeNotifications, pushNotification } = require("./notificationsStore");
const crypto = require("crypto");

const PORT = 5050;
const upload = multer({
    storage: multer.memoryStorage()
});

// Path to your Fabric helper script
const fabricScript = path.join(__dirname, "fabric.sh");


// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
    res.json({
        message: "Land Registry Backend Running 🚀"
    });
});


// ==========================================
// AUTH (demo OTP login)
// ==========================================

app.post("/api/auth/send-otp", (req, res) => {
    const { name, mobile, role } = req.body || {};

    if (!name || name.trim().length < 2) {
        return res.status(400).json({ success: false, error: "Name must be at least 2 characters" });
    }
    if (!mobile || !/^\d{10}$/.test(mobile)) {
        return res.status(400).json({ success: false, error: "Mobile must be exactly 10 digits" });
    }
    if (role !== "citizen" && role !== "official") {
        return res.status(400).json({ success: false, error: "Role must be citizen or official" });
    }

    otpStore.set(mobile, {
        name: name.trim(),
        role
    });

    console.log(`📩 [DEMO OTP] ${mobile} -> any 6-digit code will work (OTP check disabled)`);

    return res.json({
        success: true,
        message: "OTP generated — check the backend server console (no real SMS is sent in this demo)."
    });
});

app.post("/api/auth/verify-otp", (req, res) => {
    const { mobile, otp } = req.body || {};

    const entry = otpStore.get(mobile);

    if (!entry) {
        return res.status(400).json({ success: false, error: "Please request a code first." });
    }

    if (!/^\d{6}$/.test(String(otp || "").trim())) {
        return res.status(400).json({ success: false, error: "Enter any 6-digit code." });
    }

    otpStore.delete(mobile);

    const token = crypto.randomBytes(24).toString("hex");
    sessions.set(token, {
        name: entry.name,
        mobile,
        role: entry.role,
        loggedInAt: new Date().toISOString()
    });

    return res.json({
        success: true,
        token,
        user: { name: entry.name, mobile, role: entry.role }
    });
});

app.post("/api/auth/logout", requireAuth, (req, res) => {
    const header = req.headers["authorization"] || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    sessions.delete(token);
    return res.json({ success: true });
});


// ==========================================
// SUBMISSION TRACKING
// ==========================================

app.get("/api/requests", requireAuth, (req, res) => {
    const all = readRequests();
    const { landID } = req.query;

    if (landID) {
        const landEntries = all.filter(r => r.landID.toUpperCase() === landID.toUpperCase());
        if (req.user.role === "official") {
            return res.json({ success: true, requests: landEntries });
        }
        const owns = landEntries.some(r => r.owner?.mobile === req.user.mobile);
        if (!owns) {
            return res.status(403).json({ success: false, error: "Not authorized to view this property's records" });
        }
        return res.json({ success: true, requests: landEntries });
    }

    if (req.user.role === "official") {
        return res.json({ success: true, requests: all });
    }
    const mine = all.filter(r => r.owner?.mobile === req.user.mobile);
    return res.json({ success: true, requests: mine });
});

app.patch("/api/requests/:referenceNo/status", requireAuth, requireRole("official"), (req, res) => {
    const { status } = req.body || {};
    const validStatuses = ["Scheduled", "Submitted", "Under Review", "Verified"];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, error: "status must be one of Scheduled, Submitted, Under Review, Verified" });
    }

    const all = readRequests();
    const record = all.find((r) => r.referenceNo === req.params.referenceNo);

    if (!record) {
        return res.status(404).json({ success: false, error: "Not found" });
    }

    record.status = status;
    record.updatedAt = new Date().toISOString();
    writeRequests(all);

    pushNotification({
        type: "status_change",
        landID: record.landID,
        message: `${record.landID} status changed to ${status}`,
        audience: "official",
    });
    pushNotification({
        type: "status_change",
        landID: record.landID,
        message: `Your property ${record.landID} status changed to ${status}`,
        audience: { ownerMobile: record.owner?.mobile },
    });

    return res.json({ success: true, request: record });
});

// ==========================================
// NOTIFICATIONS
// ==========================================

app.get("/api/notifications", requireAuth, (req, res) => {
    const all = readNotifications();
    if (req.user.role === "official") {
        return res.json({ success: true, notifications: all.filter(n => n.audience === "official") });
    }
    const mine = all.filter(n => n.audience?.ownerMobile === req.user.mobile);
    return res.json({ success: true, notifications: mine });
});

app.patch("/api/notifications/:id/read", requireAuth, (req, res) => {
    const all = readNotifications();
    const record = all.find((n) => n.id === req.params.id);

    if (!record) {
        return res.status(404).json({ success: false, error: "Not found" });
    }

    record.read = true;
    writeNotifications(all);

    return res.json({ success: true });
});


// ==========================================
// GET LAND PROOF FROM BLOCKCHAIN
// ==========================================

app.get("/api/proof/:landID", (req, res) => {

    const landID = req.params.landID;

    console.log("GET PROOF REQUEST:", landID);

    execFile(
        fabricScript,
        ["get", landID],
        {
            cwd: __dirname
        },
        (error, stdout, stderr) => {

            console.log("STDOUT:", stdout);
            console.log("STDERR:", stderr);

            if (error) {

                console.log("ERROR:", error);

                return res.status(500).json({
                    success: false,
                    error: error.message,
                    stderr
                });
            }
// ==========================================
// GET LAND PROOF HISTORY FROM BLOCKCHAIN
// ==========================================

app.get("/api/history/:landID", (req, res) => {

    const landID = req.params.landID;

    console.log("GET HISTORY REQUEST:", landID);

    execFile(

        fabricScript,

        ["history", landID],

        {

            cwd: __dirname

        },

        (error, stdout, stderr) => {

            console.log("STDOUT:", stdout);

            console.log("STDERR:", stderr);

            if (error) {

                console.log("ERROR:", error);

                return res.status(500).json({

                    success: false,

                    error: error.message,

                    stderr

                });

            }

            try {

                const lines = stdout.trim().split("\n");

                const jsonLine = lines.find((line) =>
                    line.trim().startsWith("[")
                );

                if (!jsonLine) {

                    throw new Error(
                        "No history JSON found in Fabric response"
                    );

                }

                const history = JSON.parse(
                    jsonLine.trim()
                );

                return res.json(history);

            } catch (err) {

                console.log(
                    "HISTORY PARSE ERROR:",
                    err.message
                );

                return res.status(500).json({

                    success: false,

                    error:
                        "Could not parse Fabric history response",

                    output: stdout

                });

            }

        }

    );

});

            try {

                // Fabric output contains:
                // Using organization 1
                // followed by the actual JSON

                const lines = stdout.trim().split("\n");

                const jsonLine = lines.find((line) =>
                    line.trim().startsWith("{")
                );

                if (!jsonLine) {
                    throw new Error(
                        "No JSON found in Fabric response"
                    );
                }

                const proof = JSON.parse(
                    jsonLine.trim()
                );

                return res.json({
                    success: true,
                    proof: proof
                });

            } catch (err) {

                console.log(
                    "PARSE ERROR:",
                    err.message
                );

                return res.status(500).json({
                    success: false,
                    error: "Could not parse Fabric response",
                    output: stdout
                });
            }
        }
    );
});


// ==========================================
// STORE LAND PROOF ON BLOCKCHAIN
// ==========================================

app.post("/api/store", requireAuth, requireRole("official"), (req, res) => {

    const {
        landID,
        dataHash,
        deedType,
        ownerName,
        ownerMobile,
        registrationDate
    } = req.body;

    // Basic validation
    if (!landID || !dataHash || !deedType || !ownerName || !ownerMobile || !registrationDate) {

        return res.status(400).json({
            success: false,
            error:
                "landID, dataHash, deedType, ownerName, ownerMobile and registrationDate are required"
        });
    }

    console.log(
        "STORE PROOF REQUEST:",
        landID,
        dataHash,
        deedType
    );

    execFile(
        fabricScript,
        [
            "store",
            landID,
            dataHash,
            deedType
        ],
        {
            cwd: __dirname
        },
        (error, stdout, stderr) => {

            console.log("STDOUT:", stdout);
            console.log("STDERR:", stderr);

            if (error) {

                console.log("ERROR:", error);

                return res.status(500).json({
                    success: false,
                    error: error.message,
                    stderr
                });
            }

            const referenceNo = "REQ-" + Math.floor(10000000 + Math.random() * 89999999);
            const now = new Date().toISOString();
            const status = new Date(registrationDate) > new Date() ? "Scheduled" : "Submitted";
            const record = {
                referenceNo,
                landID,
                deedType,
                dataHash,
                owner: { name: ownerName, mobile: ownerMobile },
                registeredBy: { name: req.user.name, mobile: req.user.mobile },
                status,
                registrationDate,
                createdAt: now,
                updatedAt: now
            };
            const all = readRequests();
            all.unshift(record);
            writeRequests(all);

            pushNotification({
                type: "new_entry",
                landID,
                message: `New ${deedType} registered for ${landID}`,
                audience: "official",
            });
            pushNotification({
                type: "new_entry",
                landID,
                message: `A new ${deedType} was registered for your property ${landID}`,
                audience: { ownerMobile },
            });

            return res.json({
                success: true,
                message:
                    "Proof stored successfully on Hyperledger Fabric",
                output: stdout,
                referenceNo,
                status
            });
        }
    );
});


// ==========================================
// START SERVER
// ==========================================
// ==========================================
// VERIFY LAND PROOF ON BLOCKCHAIN
// ==========================================

app.post("/api/verify", (req, res) => {

    const { landID, dataHash } = req.body;

    if (!landID || !dataHash) {
        return res.status(400).json({
            success: false,
            error: "landID and dataHash are required"
        });
    }

    console.log("VERIFY PROOF REQUEST:", landID, dataHash);

    execFile(
        fabricScript,
        ["get", landID],
        { cwd: __dirname },
        (error, stdout, stderr) => {

            console.log("STDOUT:", stdout);
            console.log("STDERR:", stderr);

            if (error) {
                return res.status(500).json({
                    success: false,
                    error: error.message,
                    stderr
                });
            }

            try {
                const lines = stdout.trim().split("\n");

                const jsonLine = lines.find(line =>
                    line.trim().startsWith("{")
                );

                if (!jsonLine) {
                    throw new Error("No JSON found in Fabric response");
                }

                const proof = JSON.parse(jsonLine.trim());

                const verified = proof.dataHash === dataHash;

                return res.json({
                    success: true,
                    verification: {
                        landID: landID,
                        verified: verified,
                        storedHash: proof.dataHash,
                        providedHash: dataHash,
                        proofType: proof.proofType,
                        timestamp: proof.timestamp
                    }
                });

            } catch (err) {
                return res.status(500).json({
                    success: false,
                    error: "Could not parse Fabric response",
                    output: stdout
                });
            }
        }
    );
});
app.post("/api/upload-proof", upload.single("document"), (req, res) => {
    try {
        const crypto = require("crypto");

        if (!req.file) {
            return res.status(400).json({
                success: false,
                error: "No document uploaded"
            });
        }

        const dataHash = crypto
            .createHash("sha256")
            .update(req.file.buffer)
            .digest("hex");

        res.json({
            success: true,
            message: "Document hashed successfully",
            fileName: req.file.originalname,
            dataHash: dataHash
        });

    } catch (error) {
        console.error("UPLOAD ERROR:", error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});
// ==========================================
// BLOCKCHAIN STATUS
// ==========================================

app.get("/api/status", async (req, res) => {

    try {

        return res.json({
            success: true,
            status: "online",
            blockchain: "Hyperledger Fabric",
            network: "Running",
            timestamp: new Date().toISOString()
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            error: error.message
        });

    }

});
// ==========================================
// GET LAND PROOF HISTORY FROM BLOCKCHAIN
// ==========================================

app.get("/api/history/:landID", (req, res) => {

    const landID = req.params.landID;

    console.log("HISTORY REQUEST:", landID);

    execFile(

        fabricScript,

        ["history", landID],

        {

            cwd: __dirname

        },

        (error, stdout, stderr) => {

            console.log("STDOUT:", stdout);

            console.log("STDERR:", stderr);

            if (error) {

                console.log("ERROR:", error);

                return res.status(500).json({

                    success: false,

                    error: error.message,

                    stderr

                });

            }

            try {

                const lines = stdout.trim().split("\n");

                const jsonLine = lines.find((line) =>

                    line.trim().startsWith("[")

                );

                if (!jsonLine) {

                    throw new Error(

                        "No history JSON found in Fabric response"

                    );

                }

                const history = JSON.parse(

                    jsonLine.trim()

                );

                return res.json(history);

            } catch (err) {

                console.log(

                    "HISTORY PARSE ERROR:",

                    err.message

                );

                return res.status(500).json({

                    success: false,

                    error:

                        "Could not parse Fabric history response",

                    output: stdout

                });

            }

        }

    );

});
app.listen(PORT, () => {

    console.log(
        `🚀 Backend running on http://localhost:${PORT}`
    );
});
