const express = require("express");
const app = express();
const mongoose = require("mongoose")
const port = 3000;

require ("dotenv").config();

app.listen(port, () => {
	console.log(`Server is running ${port}`)
	
});

const connectionString = process.env.CONNECT_STRING

mongoose
	.connect(connectionString)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => console.log(err));