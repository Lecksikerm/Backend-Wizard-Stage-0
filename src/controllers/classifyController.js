const classifyName = async (req, res) => {
    try {
        const { name } = req.query;

        // Missing name
        if (name === undefined) {
            return res.status(400).json({
                status: "error",
                message: "Missing or empty name parameter"
            });
        }

        // Not a string
        if (typeof name !== "string") {
            return res.status(422).json({
                status: "error",
                message: "name is not a string"
            });
        }

        const trimmedName = name.trim();

        // Empty string
        if (!trimmedName) {
            return res.status(400).json({
                status: "error",
                message: "Missing or empty name parameter"
            });
        }

        const response = await fetch(
            `https://api.genderize.io?name=${encodeURIComponent(trimmedName)}`
        );

        if (!response.ok) {
            return res.status(502).json({
                status: "error",
                message: "Failed to fetch data from upstream service"
            });
        }

        const result = await response.json();

        // Edge case required by the assessment
        if (result.gender === null || result.count === 0) {
            return res.status(422).json({
                status: "error",
                message: "No prediction available for the provided name"
            });
        }

        const probability = Number(result.probability);
        const sampleSize = Number(result.count);

        return res.status(200).json({
            status: "success",
            data: {
                name: String(result.name).toLowerCase(),
                gender: result.gender,
                probability,
                sample_size: sampleSize,
                is_confident: probability >= 0.7 && sampleSize >= 100,
                processed_at: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error("Classification error:", error);

        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};

module.exports = { classifyName };