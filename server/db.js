const sql = require("mssql/msnodesqlv8");

const config = {
    // Dùng chuỗi kết nối trực tiếp để vượt qua mọi rào cản user/pass
    connectionString: "Driver={ODBC Driver 17 for SQL Server};Server=localhost\\SQLEXPRESS;Database=ChatAppDB;Trusted_Connection=yes;"
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log("------------------------------------");
        console.log("✅ Connected to SQL Server thành công!");
        console.log("------------------------------------");
    } catch (err) {
        console.log("❌ Lỗi kết nối: ", err.message);
    }
}

module.exports = { sql, connectDB };