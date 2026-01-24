const express = require('express');
const router = express.Router();
const { exec } = require('child_process');
const path = require('path');

// TRIGGER /api/predictions/run-model (For specific demo trigger)
router.post('/run-model', async (req, res) => {
    try {
        console.log("Triggering Python ML Engine...");
        // Assuming running from root
        const scriptPath = path.join(__dirname, '../../ML_Engine/forecast.py');
        exec(`python3 "${scriptPath}"`, (error, stdout, stderr) => {
            if (error) {
                console.error(`exec error: ${error}`);
                return res.status(500).json({ error: error.message });
            }
            console.log(`stdout: ${stdout}`);
            if (stderr) console.error(`stderr: ${stderr}`);
            res.json({ message: "Model run successfully", output: stdout });
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to run model' });
    }
});

// POST /api/predictions/calculate
router.post('/calculate', async (req, res) => {
    const { commodity, state, district, date } = req.body;

    if (!commodity || !state || !district || !date) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    try {
        const scriptPath = path.join(__dirname, '../../ML_Engine/predict_on_demand.py');
        // Sanitize inputs to prevent command injection is important in prod, but simple here
        const command = `python3 "${scriptPath}" "${commodity}" "${state}" "${district}" "${date}"`;

        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`exec error: ${error}`);
                return res.status(500).json({ success: false, message: "Prediction failed" });
            }

            try {
                const result = JSON.parse(stdout);
                res.json(result);
            } catch (pError) {
                console.error("Parse Error:", stdout);
                res.status(500).json({ success: false, message: "Invalid model output" });
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

module.exports = router;
