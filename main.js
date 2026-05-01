
const express = require('express');
const db = require('./utils/db-connection');
const studentRoutes = require('./routes/studentRoutes');

const studentModel = require('./models/student');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/students', studentRoutes);

db.sync({force:true}).then(()=>{ 
app.listen(5000, (err) => {
   
    console.log(`Server is running at http://localhost:5000`);
});

})
.catch((err)=>{
    console.log(err)
})
