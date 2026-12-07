function isBelowAttendanceThreshold(percentage, threshold){
    // verify score and percentages are valid number
    if(!Number.isFinite(percentage) || !Number.isFinite(threshold) || percentage < 0 || threshold < 0 || threshold > 100) return null

    return percentage < threshold
}

console.log(isBelowAttendanceThreshold(60, 75));
console.log(isBelowAttendanceThreshold(74.9, 75));
console.log(isBelowAttendanceThreshold(75, 75));
console.log(isBelowAttendanceThreshold(90, 75));