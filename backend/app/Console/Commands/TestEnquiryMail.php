<?php

namespace App\Console\Commands;

use App\Mail\AdminEnquiryAlertMail;
use App\Mail\UserThankYouMail;
use App\Models\Enquiry;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class TestEnquiryMail extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'mail:test-enquiry {user_email? : The test recipient email for the user thank you message}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test sending Admin Enquiry Alert and User Thank You emails';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $adminEmail = config('mail.admin_address', 'support@biswaseducation.com');
        $userEmail = $this->argument('user_email') ?: 'student@example.com';

        $this->info("=========================================");
        $this->info(" Biswas Institute - Mail System Tester");
        $this->info("=========================================");
        $this->table(
            ['Setting', 'Value'],
            [
                ['Mailer', config('mail.default')],
                ['Host', config('mail.mailers.smtp.host')],
                ['Port', config('mail.mailers.smtp.port')],
                ['Scheme', config('mail.mailers.smtp.scheme') ?: '(default)'],
                ['Username', config('mail.mailers.smtp.username') ?: '(empty)'],
                ['Password Set', !empty(config('mail.mailers.smtp.password')) ? 'Yes (hidden)' : 'No (empty)'],
                ['From Address', config('mail.from.address')],
                ['From Name', config('mail.from.name')],
                ['Admin Alert Recipient', $adminEmail],
                ['User Thank You Recipient', $userEmail],
            ]
        );

        // Create a mock enquiry for testing
        $mockEnquiry = new Enquiry([
            'name' => 'Adarsh Krishna',
            'phone' => '+91 94470 12345',
            'email' => $userEmail,
            'course_interested' => 'CA Course',
            'message' => 'I would like to inquire about the next CA Foundation batch schedule, hostel facilities, and fee structure.',
            'status' => 'new',
        ]);
        $mockEnquiry->id = 999;
        $mockEnquiry->created_at = now();

        $this->info("\n1. Testing Admin Alert Email -> {$adminEmail}...");
        try {
            Mail::to($adminEmail)->send(new AdminEnquiryAlertMail($mockEnquiry));
            $this->info("   ✓ Admin alert email sent successfully!");
        } catch (\Throwable $e) {
            $this->error("   ✗ Failed to send admin alert email:");
            $this->error("     " . $e->getMessage());
        }

        $this->info("\n2. Testing User Thank You Email -> {$userEmail}...");
        try {
            Mail::to($userEmail)->send(new UserThankYouMail($mockEnquiry));
            $this->info("   ✓ User thank you email sent successfully!");
        } catch (\Throwable $e) {
            $this->error("   ✗ Failed to send user thank you email:");
            $this->error("     " . $e->getMessage());
        }

        $this->info("\nTest completed.");
        return 0;
    }
}
