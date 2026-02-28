const mysql=require('mysql2')
// Create a connection to the database
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gveteri'
  });
// Connect to the database
con.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database!');
    
    // Example query
    // con.query('SELECT * FROM veterinaire', (err, results, fields) => {
    //   if (err) throw err;
    //   console.log(results);
    // });
  
    // Close the connection
    con.end();
  });

  module.exports=con