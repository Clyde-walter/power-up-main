import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactRequest {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, company, phone, email, service, message }: ContactRequest = await req.json();

    // Validate required fields
    if (!name || !phone || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Save to database
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);

    const { error: dbError } = await supabaseClient
      .from("contact_submissions")
      .insert({
        name,
        company: company || null,
        phone,
        email,
        service: service || null,
        message,
        status: "new",
      });

    if (dbError) {
      console.error("Error saving to database:", dbError);
    }

    // Send email to company
    const companyEmailResponse = await resend.emails.send({
      from: "Darlington Power Tech <onboarding@resend.dev>",
      to: ["darlingtonpowertech@gmail.com"],
      subject: `New Contact Form Submission: ${service || "General Inquiry"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #0f172a; border-bottom: 3px solid #f97316; padding-bottom: 10px;">
            New Contact Form Submission
          </h1>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #334155; margin-top: 0;">Contact Details</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Company:</strong> ${company || "Not provided"}</p>
            <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Service Needed:</strong> ${service || "Not specified"}</p>
          </div>
          
          <div style="background: #fff7ed; padding: 20px; border-radius: 8px; border-left: 4px solid #f97316;">
            <h2 style="color: #334155; margin-top: 0;">Message</h2>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          
          <p style="color: #64748b; font-size: 12px; margin-top: 30px;">
            This email was sent from the Darlington Power Tech website contact form.
          </p>
        </div>
      `,
    });

    console.log("Email sent to company:", companyEmailResponse);

    // Send confirmation email to customer
    const customerEmailResponse = await resend.emails.send({
      from: "Darlington Power Tech <onboarding@resend.dev>",
      to: [email],
      subject: "We've Received Your Message - Darlington Power Tech",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #0f172a; border-bottom: 3px solid #f97316; padding-bottom: 10px;">
            Thank You for Contacting Us!
          </h1>
          
          <p>Dear ${name},</p>
          
          <p>Thank you for reaching out to Darlington Power Tech. We have received your message and our team will get back to you as soon as possible.</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #334155; margin-top: 0;">Your Message Summary</h2>
            <p><strong>Service Requested:</strong> ${service || "General Inquiry"}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; color: #64748b;">${message}</p>
          </div>
          
          <div style="background: #fef2f2; padding: 20px; border-radius: 8px; border-left: 4px solid #f97316;">
            <h3 style="color: #0f172a; margin-top: 0;">⚡ Need Emergency Assistance?</h3>
            <p>For high-voltage electrical emergencies, call us immediately:</p>
            <p style="font-size: 24px; font-weight: bold; color: #f97316;">
              <a href="tel:07068602159" style="color: #f97316; text-decoration: none;">0706 860 2159</a>
            </p>
            <p style="color: #64748b;">Available 24/7</p>
          </div>
          
          <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>Darlington Power Tech Team</strong><br>
            <span style="color: #64748b;">Powering Reliability. Ensuring Safety.</span>
          </p>
        </div>
      `,
    });

    console.log("Confirmation email sent to customer:", customerEmailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Emails sent successfully" 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
