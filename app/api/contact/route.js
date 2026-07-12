import nodemailer from "nodemailer";


export async function POST(request) {

    try {

        const body = await request.json();
        const { name, email, message } = body;

        if (!name || !email || !message) {
            return Response.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: process.env.CONTACT_RECEIVER_EMAIL,
            replyTo: email,
            subject: `Portfolio Contact Form - ${name}`,
            text: `
                    Name: ${name}
                    Email: ${email}

                    Message:
                    ${message}
                    `,
            html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.7;">
                        <h2>New message from your portfolio</h2>
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Message:</strong></p>
                        <p>${message.replace(/\n/g, "<br />")}</p>
                    </div>
                    `,
        });

        return Response.json({
            success: true,
            message: "Message sent successfully.",
        });

    } catch (error) {

        console.error("CONTACT_FORM_ERROR:", error);

        return Response.json(
            {
                success: false,
                message: "Something went wrong while sending the message.",
            },
            { status: 500 }
        );

    }
}