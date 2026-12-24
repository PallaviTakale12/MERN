const mysql = require('mysql2/promise')
const dotenv = require('dotenv')

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})


// 1. Get All Courses
async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 2. Get Course By ID
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE id=?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 3. Create Course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (courseName, description, startDate, endDate, totalPlannedHours)
        VALUES (?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql,
            [courseName, description, startDate, endDate, totalPlannedHours])

        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 4. Update Course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET courseName=?, description=?, startDate=?, endDate=?, totalPlannedHours=?
        WHERE id=?`

        const [result] = await db.execute(sql,
            [courseName, description, startDate, endDate, totalPlannedHours, courseId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 5. Update Course Status
async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status=? WHERE id=?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 6. Delete Course
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE id=?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 7. Get Courses By Status
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status=?"
        const [rows] = await db.execute(sql, [status])
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}
// 1. Get All Modules
async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 2. Get Module By ID
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE id=?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 3. Get Modules By Course
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE courseId=?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 4. Create Module
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (courseId, moduleName, description, plannedHours)
        VALUES (?, ?, ?, ?)`

        const [result] = await db.execute(sql,
            [courseId, moduleName, description, plannedHours])

        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 5. Update Module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET moduleName=?, description=?, plannedHours=?
        WHERE id=?`

        const [result] = await db.execute(sql,
            [moduleName, description, plannedHours, moduleId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 6. Update Module Status
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status=? WHERE id=?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


// 7. Delete Module
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE id=?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function main() {
    try {

        // -------- COURSES --------

        const courses = await getAllCourses()
        console.log("All Courses:", courses)

        // const id = await createCourse(
        //     'Java Full Stack',
        //     'Java, JDBC and Spring Boot',
        //     '2027-01-01',
        //     '2027-03-30',
        //     120
        // )
        // console.log("New Course ID:", id)

        // const course = await getCourseById(1)
        // console.log("Course:", course)

        // const count = await updateCourseStatus(1, 'INACTIVE')
        // console.log("Updated Rows:", count)

        // const coursesByStatus = await getCoursesByStatus('ACTIVE')
        // console.log("Courses By Status:", coursesByStatus)


        // -------- MODULES --------

        const modules = await getAllModules()
        console.log("All Modules:", modules)

        // const module = await getModuleById(1)
        // console.log("Module:", module)

        // const modulesByCourse = await getModulesByCourse(1)
        // console.log("Modules By Course:", modulesByCourse)

        // const id = await createModule(
        //     1,
        //     'Core Java',
        //     'Java fundamentals and OOP',
        //     30
        // )
        // console.log("New Module ID:", id)

        // const count = await updateModuleStatus(1, 'INACTIVE')
        // console.log("Updated Rows:", count)

    }
    catch(err) {
        console.log("ERROR:", err)
    }
    finally {
        await db.end()
    }
}

main()