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

        // In a real scenario, you would use your own email here
        // For now, we'll simulate the send or use a placeholder if no key
        if (!process.env.RESEND_API_KEY) {
            console.log("Resend API Key missing, logging submission:", result.data);
            return NextResponse.json({ success: true, message: "Message logged (Dev mode)" });
        }

        const data = await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: ["aldyernesto@gmail.com"], // Ideally from env var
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

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error("Contact API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error", details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}
