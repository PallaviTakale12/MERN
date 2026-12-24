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

// 1. Get All Users
async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// 2. Get User By ID
async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE id=?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// 3. Get User By Email
async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email=?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// 4. Create User
async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = `INSERT INTO users
        (name, email, passwd, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql,
            [name, email, password, phone, designation, role])

        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// 5. Update User
async function updateUser(userId, name, phone, designation) {
    try {
        const sql = `UPDATE users
        SET name=?, phone=?, designation=?
        WHERE id=?`

        const [result] = await db.execute(sql,
            [name, phone, designation, userId])

        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// 6. Update User Status
async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status=? WHERE id=?"
        const [result] = await db.execute(sql, [status, userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// 7. Delete User
async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE id=?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

// Main Function
async function main() {
    try {
        // const users = await getAllUsers()
        // console.log("All Users:", users)

        const user = await getUserById(1)
        console.log("User:", user)

        // const user = await getUserByEmail('rahul@gmail.com')
        // console.log("User:", user)

        // const id = await createUser(
        //     'Rahul Patil',
        //     'rahul@gmail.com',
        //     'rahul123',
        //     '9876543210',
        //     'Trainer',
        //     'ADMIN'
        // )
        // console.log("New User ID:", id)

        // const count = await updateUser(1, 'Rahul Patil',
        //     '9876543215', 'Senior Trainer')
        // console.log("Updated Rows:", count)

        // const count = await updateUserStatus(1, 'INACTIVE')
        // console.log("Status Updated:", count)

        // const count = await deleteUser(1)
        // console.log("Deleted Rows:", count)

    }
    catch(err) {
        console.log("ERROR:", err)
    }
    finally {
        await db.end()
    }
}

main()