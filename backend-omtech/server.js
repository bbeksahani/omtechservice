const express = require("express");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* ---------------- MIDDLEWARE ---------------- */

app.use(cors());
app.use(express.json());

// Request logger (you will now see POST /send)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
    next();
});

/* ---------------- DATABASE ---------------- */

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error:", err));

const RequestSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    serviceType: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const Request = mongoose.model("Request", RequestSchema);

/* ---------------- EMAIL SETUP ---------------- */

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS
    }
});

/* ---------------- API ROUTE ---------------- */

app.post("/send", async (req, res) => {

    const { fullName, phone, serviceType, description } = req.body;

    // Print customer info in terminal
    console.log("===== NEW CUSTOMER REQUEST =====");
    console.log("Name:", fullName);
    console.log("Phone:", phone);
    console.log("Service:", serviceType);
    console.log("Problem:", description);
    console.log("================================");

    // Validation
    if (!fullName || !phone || !serviceType || !description) {
        return res.status(400).json({ message: "All fields required" });
    }

    try {

        /* -------- SAVE TO DATABASE -------- */
        const newRequest = new Request({
            fullName,
            phone,
            serviceType,
            description
        });

        await newRequest.save();

        /* -------- EMAIL TO YOU (OWNER) -------- */
        await transporter.sendMail({
            from: `"OM Tech Service" <${process.env.EMAIL}>`,
            to: process.env.EMAIL,
            subject: "⚡ New Electrical Service Request",
            html: `
                <h2>New Customer Booking</h2>
                <hr/>
                <p><b>Name:</b> ${fullName}</p>
                <p><b>Phone:</b> ${phone}</p>
                <p><b>Service Needed:</b> ${serviceType}</p>
                <p><b>Problem:</b></p>
                <p>${description}</p>
                <br/>
                <h3 style="color:red;">Call customer immediately!</h3>
            `
        });

        /* -------- AUTO REPLY TO CUSTOMER -------- */
        // (customer will feel professional service)
        await transporter.sendMail({
            from: `"OM Tech Service" <${process.env.EMAIL}>`,
            to: process.env.EMAIL, // (later we can ask customer's email field)
            subject: "We received your service request",
            html: `
                <h2>Thank you for contacting OM Tech Service</h2>
                <p>Dear ${fullName},</p>

                <p>Your electrical service request has been received successfully.</p>

                <p><b>Requested Service:</b> ${serviceType}</p>

                <p>Our technician will call you shortly on your provided number:</p>
                <h3>${phone}</h3>

                <br/>
                <p>For urgent help you can call directly:</p>
                <h3>+977 9860699807</h3>

                <br/>
                <p>— OM Tech & Service</p>
                <p>Kathmandu, Nepal</p>
            `
        });

        res.status(200).json({ message: "Sent Successfully" });

    } catch (err) {
        console.log("SEND ERROR:", err);
        res.status(500).json({ message: "Error sending" });
    }
});

/* ---------------- SERVER ---------------- */

app.listen(5000, () => console.log("Server running on port 5000"));
