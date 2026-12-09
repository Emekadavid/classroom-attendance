const attendance = [80, 65, 90, 74.5, 100];

function calculateAverage(scores) {
    if (!Array.isArray(scores) || scores.length === 0) {
        return null;
    }

    const total = scores.reduce((sum, score) => sum + score, 0);

    return total / scores.length;
}

console.log("Average attendance:", calculateAverage(attendance));
console.log("School:", process.env.SCHOOL_NAME);

