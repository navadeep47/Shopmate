const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const { runShopAgent } = require('../services/agentServices');
const authenticate = require('../middleware/authenticate');
const authorization = require('../middleware/authorization');

// POST /api/ai/ask-policy
router.post('/agent', authenticate, authorizeRoles('admin','user'), async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }
        const answer = await runShopAgent(message);
        res.json({ answer });
    } catch (error) {
        console.error("Error in /agent:", error);
        res.status(500).json({ error: "Failed to run agent" });
    }
});

module.exports = router;
