<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Biswas Institute</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f1f5f9; padding: 30px 10px;">
    <tr>
      <td align="center">
        <!-- Main Container -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #ffffff; border-radius: 18px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08); border: 1px solid #e2e8f0;">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #0c3974 0%, #1d4ed8 100%); padding: 36px 30px 30px; text-align: center;">
              <div style="color: #ffffff; font-size: 26px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;">
                BISWAS INSTITUTE
              </div>
              <div style="color: #93c5fd; font-size: 10px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; margin-top: 4px;">
                EDUCATION FOR A BRIGHTER TOMORROW
              </div>
            </td>
          </tr>

          <!-- Welcome Message -->
          <tr>
            <td style="padding: 32px 30px 15px;">
              <h2 style="margin: 0 0 14px; color: #0c3974; font-size: 22px; font-weight: 800;">
                Dear {{ $enquiry->name }},
              </h2>
              <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.7; color: #334155;">
                Thank you for your interest in <strong>Biswas Institute</strong>! We have received your admission enquiry regarding <strong>{{ $enquiry->course_interested ?: 'our professional commerce programmes' }}</strong>.
              </p>
              <p style="margin: 0 0 20px; font-size: 14px; line-height: 1.7; color: #334155;">
                Our academic counseling team is reviewing your details and one of our advisors will contact you shortly on <strong>{{ $enquiry->phone }}</strong> to guide you through course details, batch schedules, syllabus, and admission procedures.
              </p>

              <!-- Enquiry Details Box -->
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 800; color: #0c3974; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
                  Your Enquiry Summary
                </div>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size: 13px;">
                  <tr>
                    <td style="color: #64748b; padding: 4px 0; width: 40%; font-weight: 600;">Program / Course:</td>
                    <td style="color: #0f172a; padding: 4px 0; font-weight: 700;">{{ $enquiry->course_interested ?: 'General Admission' }}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; padding: 4px 0; font-weight: 600;">Phone Number:</td>
                    <td style="color: #0f172a; padding: 4px 0;">{{ $enquiry->phone }}</td>
                  </tr>
                  @if(!empty($enquiry->email))
                  <tr>
                    <td style="color: #64748b; padding: 4px 0; font-weight: 600;">Email Address:</td>
                    <td style="color: #0f172a; padding: 4px 0;">{{ $enquiry->email }}</td>
                  </tr>
                  @endif
                  @if(!empty($enquiry->message))
                  <tr>
                    <td style="color: #64748b; padding: 4px 0; font-weight: 600; vertical-align: top;">Your Message:</td>
                    <td style="color: #334155; padding: 4px 0; line-height: 1.5;">{{ $enquiry->message }}</td>
                  </tr>
                  @endif
                </table>
              </div>

              <!-- Why Biswas Highlights -->
              <div style="background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <div style="font-size: 13px; font-weight: 800; color: #1e40af; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">
                  Why Choose Biswas Institute?
                </div>
                <ul style="margin: 0; padding-left: 18px; color: #1e3a8a; font-size: 13px; line-height: 1.8;">
                  <li><strong>ICMAI Authorised Study Centre</strong> for Kottayam Chapter</li>
                  <li>Distinguished faculty comprising Practicing <strong>CAs, CMAs & Rank Holders</strong></li>
                  <li>Comprehensive coaching for <strong>CA, CMA & Integrated B.Com</strong></li>
                  <li>Personalized attention, regular mock tests, and rigorous doubt clearance</li>
                  <li>State-of-the-art AC smart classrooms, digital library & study rooms</li>
                </ul>
              </div>

              <!-- Quick Contact Callout -->
              <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 13px; color: #475569; line-height: 1.7;">
                <p style="margin: 0 0 10px; font-weight: 700; color: #0c3974;">
                  Have immediate questions? Feel free to reach out to us:
                </p>
                <div style="margin-bottom: 6px;">
                  📞 <strong>Helpline:</strong> <a href="tel:+919947915836" style="color: #1d4ed8; text-decoration: none;">+91 99479 15836</a> / <a href="tel:04812582997" style="color: #1d4ed8; text-decoration: none;">0481 258 2997</a>
                </div>
                <div style="margin-bottom: 6px;">
                  ✉️ <strong>Email:</strong> <a href="mailto:support@biswaseducation.com" style="color: #1d4ed8; text-decoration: none;">support@biswaseducation.com</a>
                </div>
                <div>
                  📍 <strong>Campus:</strong> Biswas Institute, Collectorate P.O., Kottayam, Kerala - 686 002
                </div>
              </div>

              <!-- Signoff -->
              <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #f1f5f9; font-size: 13px; color: #64748b;">
                <p style="margin: 0 0 4px; color: #0c3974; font-weight: 700;">
                  Warm regards,
                </p>
                <p style="margin: 0; font-weight: 600; color: #334155;">
                  Admissions & Counseling Team<br>
                  Biswas Institute of Management Studies
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 20px 30px; text-align: center; font-size: 11px; color: #94a3b8;">
              <p style="margin: 0 0 4px;">
                &copy; {{ date('Y') }} Biswas Institute of Management Studies. All Rights Reserved.
              </p>
              <p style="margin: 0;">
                You received this email because you submitted an enquiry on <a href="{{ config('app.url', 'https://biswaseducation.com') }}" style="color: #1d4ed8; text-decoration: none;">biswaseducation.com</a>.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
