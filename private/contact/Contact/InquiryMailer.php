<?php
declare(strict_types=1);
namespace Site\Contact;

interface InquiryMailer
{
    /** Returns only when the SMTP server accepts the message; throws on failure. */
    public function send(Inquiry $inquiry): void;
}
