const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport(
    {
        secure:true,
        host:'smtp.gmail.com',
        port:465,
        auth:{
            user:'niranjanpegada55@gmail.com',
            pass:'fueiptvmvtykltri'
        }
    }
)

function sendMail(to,sub,msg){
    transporter.sendMail({
        to:to,
        subject:sub,
        html:msg
    })
    console.log("Send Successfully");
    
}

sendMail('niranjanpegada55@gmail.com','This is testing nodemailer','hii from using nodemailer')