<?php
declare(strict_types=1);
namespace Site\Contact;

use PHPMailer\PHPMailer\PHPMailer;

final class SmtpInquiryMailer implements InquiryMailer
{
    public function __construct(private readonly array $config) {}

    public function send(Inquiry $inquiry): void
    {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = $this->config['host'];
        $mail->Port = $this->config['port'];
        $mail->SMTPAuth = true;
        $mail->Username = $this->config['username'];
        $mail->Password = $this->config['password'];
        $mail->SMTPSecure = $this->config['encryption'] === 'smtps' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
        $mail->SMTPDebug = 0;
        $mail->Timeout = 15;
        $mail->CharSet = 'UTF-8';
        $mail->setFrom($this->config['from'], 'Sitio web Andrés Barriga');
        $mail->addAddress($this->config['to']);
        $mail->addReplyTo($inquiry->email, $inquiry->name);
        $mail->Subject = 'Consulta desde el sitio web';
        $mail->isHTML(false);
        $mail->Body = "Nombre: {$inquiry->name}\nCorreo: {$inquiry->email}\n\n{$inquiry->message}\n\nAviso de privacidad: accepted-v1";
        $mail->send();
    }
}
