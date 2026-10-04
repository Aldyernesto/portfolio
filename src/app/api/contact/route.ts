import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    company: z.string().optional(),
    budget: z.string().optional(),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const result = contactSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { error: "Validation failed", details: result.error.errors },
                { status: 400 }
            );
        }

        const { name, email, company, budget, message } = result.data;

        if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL || !process.env.CONTACT_TO_EMAIL) {
            return NextResponse.json(
                { error: "The contact form isn't ready to send yet. You can message me on Instagram instead." },
                { status: 503 }
            );
        }

        const data = await resend.emails.send({
            from: process.env.CONTACT_FROM_EMAIL,
            to: [process.env.CONTACT_TO_EMAIL],
            reply_to: email,
            subject: `New Inquiry from ${name}`,
            text: `
        Name: ${name}
        Email: ${email}
        Company: ${company || "N/A"}
        Budget: ${budget || "N/A"}
        
        Message:
        ${message}
      `,
        });

        if (data.error || !data.data?.id) {
            console.error("Contact email was not accepted:", data.error);
            return NextResponse.json(
                { error: "I couldn't send your message right now. Please try again later or message me on Instagram." },
                { status: 502 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact API Error:", error);
        return NextResponse.json(
            { error: "I couldn't send your message right now. Please try again later or message me on Instagram." },
            { status: 500 }
        );
    }
}
