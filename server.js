const cust_express = require("express");
const cust_mongoose = require("mongoose");
const cust_cors = require("cors");

const app_cust = cust_express();
app_cust.use(cust_cors());
app_cust.use(cust_express.json()); // to parse JSON body
        

//mongoDB connection

cust_mongoose.connect("mongodb://127.0.0.1:27017/reactFomDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("MongoBD Connected"))
.catch(cust_err => console.log(cust_err));



// Define Schema and Model

const user_data = new cust_mongoose.Schema({
    name : String,
    email : String,
    message : String
});
const cust_user = cust_mongoose.model("cust_user", user_data);

// API to handle form data
app_cust.post("/submit", async (req, res) => {
    console.log("Received data:", req.body); // 👈 debug line
    try {
        const formdata = new cust_user(req.body);
        await formdata.save();
        res.json({ message: "Data saved successfully" });
    } catch (error) {
        console.error("Error saving data:", error); // 👈 log actual error
        res.status(500).json({ error: "Failed to save data" });
    }
});


app_cust.get('/get-users', async (req_get, resp_get) => {
    try{
        const users = await cust_user.find();
        resp_get.status(200).json(users);
    } catch (error) {
        resp_get.status(500).json({message : 'Error fetching data', error});
    }
})



// Start server
app_cust.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
}); 