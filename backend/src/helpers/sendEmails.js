import nodeMailer from 'nodemailer';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();
import hbs from 'nodemailer-express-handlebars';
import { fileURLToPath } from 'node:url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const sendEmail = async (
    subject,
    send_to,
    reply_to,
    template,
    send_from,
    name,
    link
) => {
    const transporter = nodeMailer.createTransport({
        service: "gmail",
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: process.env.USER_EMAIL,
            pass: process.env.EMAIL_PASS
                ,
        },
        tls: {
            rejectUnauthorized: false,  
            
        },
    });
    const handlebarsOptions = {
        viewEngine: {
            extName: ".handlebars",
            partialsDir: path.resolve(__dirname, "../views"),
            defaultLayout: false,
        },
        viewPath: path.resolve(__dirname, "../views"),
        extName: ".handlebars", 
    };
    transporter.use("compile", hbs(handlebarsOptions));

    const mailOptions = {
        subject: subject,
        to: send_to,
        replyTo: reply_to,
        template: template,
        from: send_from,
        context: {
            name: name,
            link: link,
        },
    };
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("Message sent: %s", info.messageId);
        return info;
    } catch (error) {
        console.log("Error sending email", error);
        throw error;  
        
    }
    
};
export default sendEmail;