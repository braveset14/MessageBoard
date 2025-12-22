const {Pool}= require('pg');
require('dotenv').config();

const pool=new Pool({
    connectionString:process.env.DATABASE_URL
});

async function setUpDatabase() {
    try{
// create messages table
     await pool.query(`
        CREATE TABLE IF NOT EXISTS messages(
        id SERIAL PRIMARY KEY,
        text TEXT NOT NULL,
        user_name VARCHAR(100) NOT NULL,
        added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`);
    console.log('✅ Table created successfully!');
    }catch(error){
        console.log('❌ Error:', error.message);
    } finally{
        await pool.end();
    }
}
module.exports=setUpDatabase;