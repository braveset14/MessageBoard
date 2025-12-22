const {Pool}=require('pg');
require('dotenv').config();

const pool=new Pool({
    connectionString:process.env.DATABASE_URL
});

const db={
    //get-messages
    async getAllMessages(){
        const result=await pool.query(
            'SELECT * FROM messages ORDER BY added DESC'
        );
        return result.rows;
    },
    //get single message
    async getMessageById(id){
        const result=await pool.query(
            "SELECT * FROM messages WHERE id = $1",[id] 
        );
        return result.rows[0];
    },
    // add new message
    async addMessage(text,username){
        const result=await pool.query(
            'INSERT INTO messages (text, user_name) VALUES ($1, $2) RETURNING *',[text, username]
        );
          return result.rows[0];
    },
};
module.exports=db;