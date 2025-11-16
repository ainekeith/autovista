import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.81.1";

interface EmailPayload {
  from: string;
  to: string[];
  subject: string;
  html: string;
}

async function sendEmail(payload: EmailPayload): Promise<{ error?: any }> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.text();
    return { error };
  }

  return {};
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactRequest {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  fileUrl?: string;
  lat?: number;
  lng?: number;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const contactData: ContactRequest = await req.json();
    console.log("Received contact submission:", contactData);

    // Generate ticket ID
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const ticketId = `AV-${year}-${random}`;

    // Get client IP
    const clientIp = req.headers.get("x-forwarded-for") || "unknown";

    // Insert contact into database
    const { data: contact, error: dbError } = await supabase
      .from("contacts")
      .insert({
        name: contactData.name,
        email: contactData.email,
        phone: contactData.phone,
        company: contactData.company,
        message: contactData.message,
        file_url: contactData.fileUrl,
        lat: contactData.lat,
        lng: contactData.lng,
        ip: clientIp,
        ticket_id: ticketId,
        status: "new",
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error(`Failed to save contact: ${dbError.message}`);
    }

    console.log("Contact saved to database:", contact);

    // Send email to admin
    const locationInfo = contactData.lat && contactData.lng 
      ? `<p><strong>Location:</strong> <a href="https://maps.google.com/?q=${contactData.lat},${contactData.lng}">View on Map</a> (${contactData.lat}, ${contactData.lng})</p>`
      : "";

    const fileInfo = contactData.fileUrl 
      ? `<p><strong>Attachment:</strong> <a href="${contactData.fileUrl}">Download File</a></p>`
      : "";

    const adminEmailHtml = `
      <h2>New Contact Submission from Autovista Website</h2>
      <p><strong>Ticket ID:</strong> ${ticketId}</p>
      <p><strong>Name:</strong> ${contactData.name}</p>
      <p><strong>Email:</strong> ${contactData.email}</p>
      <p><strong>Phone:</strong> ${contactData.phone || "Not provided"}</p>
      <p><strong>Company:</strong> ${contactData.company || "Not provided"}</p>
      <p><strong>Message:</strong></p>
      <p>${contactData.message.replace(/\n/g, '<br>')}</p>
      ${locationInfo}
      ${fileInfo}
      <p><strong>IP Address:</strong> ${clientIp}</p>
      <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
    `;

    const { error: adminEmailError } = await sendEmail({
      from: "Autovista Contact <onboarding@resend.dev>",
      to: ["keithainebyona14@gmail.com"],
      subject: `New Autovista Contact: ${contactData.name} — ${contactData.company || "No Company"}`,
      html: adminEmailHtml,
    });

    if (adminEmailError) {
      console.error("Error sending admin email:", adminEmailError);
    } else {
      console.log("Admin email sent successfully");
    }

    // Send auto-reply to user
    const userEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0D47A1;">Thank you for contacting Autovista!</h2>
        <p>Hi ${contactData.name},</p>
        <p>We've received your message and will get back to you within 24 hours.</p>
        <p><strong>Your Ticket ID:</strong> ${ticketId}</p>
        <p>Keep this ticket ID for your reference.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #666; font-size: 14px;">
          <strong>Autovista Agency</strong><br>
          Automating the Future, One Smart System at a Time<br>
          📧 keithainebyona14@gmail.com<br>
          📱 +256 780 116 246
        </p>
      </div>
    `;

    const { error: userEmailError } = await sendEmail({
      from: "Autovista Agency <onboarding@resend.dev>",
      to: [contactData.email],
      subject: "Thanks for reaching out to Autovista",
      html: userEmailHtml,
    });

    if (userEmailError) {
      console.error("Error sending user email:", userEmailError);
    } else {
      console.log("User auto-reply sent successfully");
    }

    return new Response(
      JSON.stringify({
        success: true,
        ticketId: ticketId,
        message: "Contact form submitted successfully",
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in submit-contact function:", error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message || "An error occurred processing your request"
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);