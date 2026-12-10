require("dotenv").config();
console.log("EMAIL:", process.env.EMAIL); 
console.log("PASS:", process.env.PASS);   
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,    
  },
  family: 4,
  tls: {
    rejectUnauthorized: false
  }
});

module.exports = { transporter };