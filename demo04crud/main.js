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
      waitForConnection: true
})
//async function getAllUsers(){
 //   try{
  //      const [rows] = await db.execute("SELECT * FROM users")
    //    return rows

    //}
    //catch(err){
      //  console.log("Error:",err)


    //}
//}

// async function getUserByEmail(email){
//     try{
//         const sql = "SELECT * FROM users WHERE email = ?"
//         const [rows] = await db.execute(sql,[email])
//         return rows[0] || null
//     }
//     catch(err){
//         console.log("ERROR:",err)
//     }
// }
async function updatePassword(userId, newPasswd) {
    try {
        const sql = "UPDATE users SET passwd=? WHERE id=?"
        const [result] = await db.execute(sql, [newPasswd, userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function main() {
    try {
        //const users = await getAllUsers()
        //console.log(users)

        // const email = 'nilesh1@gmail.com'
        // const user = await getUserByEmail(email)
        // if (user != null)
        //    console.log("Found:", user)
        // else
        //    console.log("User Not Found")

        const count = await updatePassword(111, 'admin#123')
        console.log("Passwords changed:", count)
    } catch(err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()



