const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Land Registry Backend Running 🚀"
    });
});

app.get("/api/history/:landID", (req, res) => {

    const landID = req.params.landID;
    console.log("Request received for:", landID);

    const cmd = `wsl bash -lc "/home/shruti/fabric-query.sh ${landID}"`;


    exec(cmd, (error, stdout, stderr) => {
        console.log("COMMAND:");
        console.log(cmd);

        console.log("STDOUT:", stdout);
        console.log("STDERR:", stderr);
        console.log("ERROR:", error);

       if (error) {
    console.log("ERROR:", error);
    console.log("STDERR:", stderr);

    return res.status(500).json({
        error: error.message,
        stderr: stderr
    });
}

        res.send(stdout);
    });
});
app.post("/api/store", (req, res) => {

    console.log("STORE REQUEST RECEIVED");
    console.log(req.body);

    const { landID, dataHash, proofType } = req.body;

    const cmd = `wsl bash -lc "/home/shruti/fabric-store.sh ${landID} ${dataHash} ${proofType}"`;
console.log("RUNNING COMMAND:");
console.log(cmd);
    exec(cmd, (error, stdout, stderr) => {

        if (error) {
            return res.status(500).json({
                error: error.message,
                stderr
            });
        }

        res.json({
            success: true,
            output: stdout
        });
    });
});
app.get("/api/status", (req, res) => {

    exec(
        'docker ps --format "{{.Names}}"',
        (error, stdout) => {

            const dockerRunning = !error;

            const fabricRunning =
                stdout.includes("peer0.org1.example.com") &&
                stdout.includes("orderer.example.com");

            res.json({
                docker: dockerRunning,
                fabric: fabricRunning,
                backend: true,
                channel: "mychannel",
                chaincode: "landproof"
            });

        }
    );

});
app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});
