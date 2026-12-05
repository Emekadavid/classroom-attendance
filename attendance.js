function calculateAttendancePercentage(sessionsAttended,totalSessions) {
    if (!Number.isInteger(sessionsAttended) || !Number.isInteger(totalSessions) ||
        sessionsAttended < 0 ||
        totalSessions <= 0 ||
        sessionsAttended > totalSessions) {
        throw new Error("Invalid attendance data");
        }
    return (sessionsAttended / totalSessions) * 100;
}

const percentage = calculateAttendancePercentage(18, 20);
console.log(`Attendance: ${percentage}%`);