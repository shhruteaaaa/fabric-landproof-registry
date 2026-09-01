const express = require("express");
const cors = require("cors");
const { execFile } = require("child_process");
const path = require("path");
const multer = require("multer");
const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;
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

app.post("/api/store", (req, res) => {

    const {
        landID,
        dataHash,
        proofType
    } = req.body;

    // Basic validation
    if (!landID || !dataHash || !proofType) {

        return res.status(400).json({
            success: false,
            error:
                "landID, dataHash and proofType are required"
        });
    }

    console.log(
        "STORE PROOF REQUEST:",
        landID,
        dataHash,
        proofType
    );

    execFile(
        fabricScript,
        [
            "store",
            landID,
            dataHash,
            proofType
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

            return res.json({
                success: true,
                message:
                    "Proof stored successfully on Hyperledger Fabric",
                output: stdout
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
