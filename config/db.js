const mysql =  require("mysql");
const connection =
mysql.createConnection({
    host:process.env.DB_HOST|| "localhost",
    user:process.env.DB_USER|| "root",
    password:process.env.DB_PASSWORD||"",
    database:process.env.DB_NAME|| "smart_canteen",
    waitForConnections: true,
    queueLimit:0
});
connection.getConnection((error) =>{
    if(error){
        console.log("Database onnection failed:",error.message );
        return;
    }

console.log("Mysql Connected Succesfully!");
conn.release();
});
module.exports  = connection;