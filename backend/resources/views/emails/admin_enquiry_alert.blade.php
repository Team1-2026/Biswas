<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Website Enquiry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f1f5f9; padding: 30px 10px;">
    <tr>
      <td align="center">
        <!-- Main Container -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #ffffff; border-radius: 18px; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08); border: 1px solid #e2e8f0;">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #0c3974 0%, #1e40af 100%); padding: 32px 30px; text-align: center;">
              <span style="display: inline-block; background-color: rgba(255, 255, 255, 0.18); color: #ffffff; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; padding: 5px 14px; border-radius: 20px; margin-bottom: 12px;">
                NEW ENQUIRY RECEIVED
              </span>
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">
                Biswas Institute Admissions
              </h1>
              <p style="margin: 6px 0 0; color: #cbd5e1; font-size: 13px;">
                A prospective student has submitted an admission enquiry through the website.
              </p>
            </td>
          </tr>

          <!-- Summary Badge -->
          <tr>
            <td style="padding: 24px 30px 10px;">
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 5px solid #1d4ed8; border-radius: 10px; padding: 16px 20px;">
                <div style="font-size: 12px; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
                  Interested Course
                </div>
                <div style="font-size: 18px; color: #0c3974; font-weight: 800; margin-top: 4px;">
                  {{ $enquiry->course_interested ?: 'General Admission Enquiry' }}
                </div>
              </div>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding: 10px 30px 25px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600; width: 35%;">
                    Student Name
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 700;">
                    {{ $enquiry->name }}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600;">
                    Phone Number
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 700;">
                    <a href="tel:{{ $enquiry->phone }}" style="color: #1d4ed8; text-decoration: none;">
                      {{ $enquiry->phone }}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600;">
                    Email Address
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a;">
                    @if(!empty($enquiry->email))
                      <a href="mailto:{{ $enquiry->email }}" style="color: #1d4ed8; text-decoration: none; font-weight: 600;">
                        {{ $enquiry->email }}
                      </a>
                    @else
                      <span style="color: #94a3b8; font-style: italic;">Not provided</span>
                    @endif
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600; vertical-align: top;">
                    Message / Query
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #334155; line-height: 1.6;">
                    {{ $enquiry->message ?: 'No message submitted.' }}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 14px; font-size: 13px; color: #64748b; font-weight: 600;">
                    Submission Time
                  </td>
                  <td style="padding: 12px 14px; font-size: 13px; color: #475569;">
                    {{ $enquiry->created_at ? $enquiry->created_at->setTimezone('Asia/Kolkata')->format('d M Y, h:i A') . ' IST' : now()->setTimezone('Asia/Kolkata')->format('d M Y, h:i A') . ' IST' }}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Action Button -->
          <tr>
            <td style="padding: 10px 30px 30px; text-align: center;">
              <a href="{{ rtrim(config('app.url', 'https://biswaseducation.com'), '/') }}/admin/enquiries" style="display: inline-block; background-color: #0c3974; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 700; padding: 13px 28px; border-radius: 9999px; box-shadow: 0 4px 10px rgba(12, 57, 116, 0.25);">
                Open Enquiries Dashboard &rarr;
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 20px 30px; text-align: center; font-size: 11px; color: #94a3b8;">
              <p style="margin: 0 0 4px;">
                This automated notification was sent to <strong>support@biswaseducation.com</strong> from Biswas Institute Website.
              </p>
              <p style="margin: 0;">
                Biswas Institute of Management Studies &bull; Kottayam &bull; Kochi, Kerala
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
