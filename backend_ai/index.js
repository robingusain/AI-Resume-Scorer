const express = require('express');
const cors = require('cors');   


const app = express();
const PORT = 4000;
require('./conn');
app.use(express.json());


app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}));


const userRoute = require('./Routes/user');
const resumeRoute = require('./Routes/resume');


app.use('/api/user', userRoute);
app.use('/api/resume', resumeRoute);

app.listen(PORT, ()=>{
    console.log('Server is running on port',PORT);
})