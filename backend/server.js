const express = require("express");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/*  DATABASE  */

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

const RequestSchema = new mongoose.Schema({
    fullName: String,
    phone: String,
    serviceType: String,
    description: String,
    date: { type: Date, default: Date.now }
});

const Request = mongoose.model("Request", RequestSchema);

/* EMAIL  */

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS
    }
});

/* API  */

app.post("/send", async (req, res) => {

    const { fullName, phone, serviceType, description } = req.body;

    try {

        // Save to database
        const newRequest = new Request({
            fullName,
            phone,
            serviceType,
            description
        });

        await newRequest.save();

        // Send email
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: process.env.EMAIL,
            subject: "New Electrical Service Request",
            html: `
                <h2>New Customer Request</h2>
                <p><b>Name:</b> ${fullName}</p>
                <p><b>Phone:</b> ${phone}</p>
                <p><b>Service:</b> ${serviceType}</p>
                <p><b>Problem:</b> ${description}</p>
            `
        });

        res.status(200).json({ message: "Sent Successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Error sending" });
    }
});

app.listen(5000, ()=> console.log("Server running on port 5000"));
