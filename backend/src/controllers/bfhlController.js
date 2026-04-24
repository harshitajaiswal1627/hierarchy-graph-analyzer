const graphService = require('../services/graphService');

exports.processNodes = (req, res) => {
    try {
        const { data } = req.body;
        
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ is_success: false, message: "Invalid input" });
        }

        const result = graphService.processGraph(data);

        // Required Response Schema [cite: 14]
        res.json({
            user_id: "harshita_jaiswal", // Format: fullname_ddmmyyyy [cite: 34]
            email_id: "hj5770@srmist.edu.in", // College email [cite: 35]
            college_roll_number: "RA2311050010053", // College roll number [cite: 35]
            hierarchies: result.hierarchies,
            invalid_entries: result.invalid_entries,
            duplicate_edges: result.duplicate_edges,
            summary: result.summary
        });
    } catch (error) {
        res.status(500).json({ is_success: false, message: error.message });
    }
};