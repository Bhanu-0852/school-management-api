const { z } = require('zod');

const schoolSchema = z.object({
    name: z.string().min(1, "School name is required"),
    address: z.string().min(1, "Address is required"),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180)
});

const validateSchool = (req, res, next) => {
    try {
        // Reassigning req.body to the parsed data strips out any random unwanted fields
        req.body = schoolSchema.parse(req.body);
        next();
    } catch (error) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
    }
};

module.exports = validateSchool;