<?php

namespace App\Mail;

use App\Models\Enquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminEnquiryAlertMail extends Mailable
{
    use Queueable, SerializesModels;

    public Enquiry $enquiry;

    /**
     * Create a new message instance.
     */
    public function __construct(Enquiry $enquiry)
    {
        $this->enquiry = $enquiry;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $courseName = !empty($this->enquiry->course_interested) ? $this->enquiry->course_interested : 'General Enquiry';
        $subject = "New Website Enquiry: {$courseName} - {$this->enquiry->name}";

        $replyTo = [];
        if (!empty($this->enquiry->email) && filter_var($this->enquiry->email, FILTER_VALIDATE_EMAIL)) {
            $replyTo[] = new Address($this->enquiry->email, $this->enquiry->name);
        }

        $fromAddress = config('mail.from.address', 'support@biswaseducation.com');
        $fromName = config('mail.from.name', 'Biswas Institute');

        return new Envelope(
            from: new Address($fromAddress, $fromName),
            subject: $subject,
            replyTo: $replyTo,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.admin_enquiry_alert',
            with: [
                'enquiry' => $this->enquiry,
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
