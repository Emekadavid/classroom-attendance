const students = [
  { id : "1", fullname: "Alice Doe", attendance_log : ["present", "present", "present", "late", "late", "absent"] },
  { id : "2", fullname: "Bob Smith", attendance_log : ["present", "present", "late", "present", "present", "late"] },
  { id : "3", fullname: "Charlie Brown", attendance_log : ["absent", "absent", "present", "present", "late", "present"] },
  { id : "4", fullname: "David Johnson", attendance_log : ["present", "absent", "present", "absent", "absent", "present"] },
  { id : "5", fullname: "Eva Green", attendance_log : ["late", "late", "absent", "absent", "present", "absent"] },
  { id : "6", fullname: "Frank White", attendance_log : ["present", "present", "present", "present"] },
];

const TOTAL_SESSION_DAYS = 6;
const ATTENDANCE_THRESHOLD = 75;

function addFlaggedStudents(student, flaggedStudents, attendance_percentage, status_tag) {
    // Add student to flagged list
    flaggedStudents.push({
        id: student.id,
        fullname: student.fullname,
        attendance_percentage: attendance_percentage,
        status_tag: status_tag
    });
}


function calculateStudentAttendance(students, totalSessionDays, attendanceThreshold) {
    //validate students records 
    if (
        !Array.isArray(students) ||
        students.length === 0 ||
        typeof totalSessionDays !== "number" ||
        totalSessionDays <= 0 ||
        typeof attendanceThreshold !== "number" ||
        attendanceThreshold < 0 ||
        attendanceThreshold > 100
    ) {
        throw new Error("Invalid input parameters");
    }
    let status_tag = "";
    const flaggedStudents = [];
    for (const student of students) {
        status_tag = "";
        // validate student record
        if (!student.id || !student.fullname || !Array.isArray(student.attendance_log) || student.attendance_log.length !== totalSessionDays) {
            status_tag = "Invalid record";
            addFlaggedStudents(student, flaggedStudents, 0, status_tag);
            continue;
        }
        // Calculate attendance percentage
        let attendance_sum = 0;
        for (const status of student.attendance_log) {
            const validStatuses = ["present", "late", "absent"];
            const status_res = String(status).trim().toLowerCase();
            if (validStatuses.includes(status_res)) {
                if (status_res === "present" || status_res === "late") {
                    attendance_sum = attendance_sum + 1 ;
                }
            }            
        }
        // Calculate attendance percentage
        const raw_percentage = (attendance_sum / totalSessionDays) * 100;        
        if (raw_percentage < attendanceThreshold) {
            status_tag = `below ${attendanceThreshold}% attendance`;
            const attendance_percentage = Math.round(raw_percentage * 100) / 100; // Round to 2 decimal places
            // Add student to flagged list
            addFlaggedStudents(student, flaggedStudents, attendance_percentage, status_tag);
        } else {
            status_tag = `above ${attendanceThreshold}% attendance`;
        }    
    }
    return flaggedStudents;    
}    


console.log(calculateStudentAttendance(students, TOTAL_SESSION_DAYS, ATTENDANCE_THRESHOLD));
console.log(calculateStudentAttendance(students, totalSessionDays, attendanceThreshold))