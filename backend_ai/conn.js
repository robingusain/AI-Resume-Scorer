const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://gusainrobin37_db_user:mCFFDRFgvxmcQgE0@cluster0.y5ocwlj.mongodb.net/?appName=Cluster0').then((res)=>{
    console.log('Databse connected succesfully');
}).catch(err=>{ 
    console.log("Something Error",err);
})


// new mongodb+srv://gusainrobin37_db_user:mCFFDRFgvxmcQgE0@cluster0.y5ocwlj.mongodb.net/?appName=Cluster0

//old mongodb+srv://gusainrobin37_db_user:1ZsWT7xKe0MsVeiX@cluster0.zpiece6.mongodb.net/?appName=Cluster0