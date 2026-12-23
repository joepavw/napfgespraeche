<?php
/**
 * Kontaktformular – Versand per PHP mail() auf All-Inkl.
 * Empfänger und Absender hier anpassen.
 */
declare(strict_types=1);

$to        = 'podcast@napfgespraeche.de';                       // Empfänger
$fromName  = 'Napfgespräche Website';
$fromMail  = 'podcast@napfgespraeche.de'; // existierendes Postfach im All-Inkl-Account – manche Server verwerfen sonst still
$subjectPrefix = '[Napfgespräche] ';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail(405, 'Nur POST erlaubt.');

$raw  = file_get_contents('php://input') ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) $data = $_POST;

$clean = static fn($v): string => trim(str_replace(["\r", "\n"], ' ', (string)($v ?? '')));

$name    = mb_substr($clean($data['name'] ?? ''), 0, 120);
$email   = mb_substr($clean($data['email'] ?? ''), 0, 200);
$topic   = mb_substr($clean($data['topic'] ?? ''), 0, 80);
$animal  = mb_substr($clean($data['animal'] ?? ''), 0, 120);
$message = mb_substr(trim((string)($data['message'] ?? '')), 0, 5000);
$consent = !empty($data['consent']);
$honey   = $clean($data['website'] ?? '');     // Honeypot – bleibt bei Menschen leer
$started = (int)($data['t'] ?? 0);             // Zeitstempel beim Laden des Formulars

// Spam-Schutz
if ($honey !== '') { echo json_encode(['ok' => true]); exit; }  // Bots still „erfolgreich“ abweisen
if ($started > 0 && (time() - $started) < 3) fail(429, 'Bitte einen Moment warten und erneut senden.');

// Validierung
if ($name === '' || mb_strlen($name) < 2) fail(422, 'Bitte deinen Namen eintragen.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail(422, 'Bitte eine gültige E-Mail-Adresse eintragen.');
if (mb_strlen($message) < 10) fail(422, 'Bitte eine Nachricht mit mindestens 10 Zeichen schreiben.');
if (!$consent) fail(422, 'Bitte der Verarbeitung deiner Angaben zustimmen.');

$subject = $subjectPrefix . ($topic !== '' ? $topic : 'Anfrage') . ' von ' . $name;
$body = "Neue Anfrage über das Kontaktformular\n"
      . "====================================\n\n"
      . "Name:     $name\n"
      . "E-Mail:   $email\n"
      . ($topic !== '' ? "Anliegen: $topic\n" : '')
      . ($animal !== '' ? "Tier:     $animal\n" : '')
      . "Zeit:     " . date('d.m.Y H:i') . "\n"
      . "IP:       " . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\n\n"
      . "Nachricht:\n----------\n$message\n";

$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encFrom    = '=?UTF-8?B?' . base64_encode($fromName) . '?=';
$headers = [
    "From: $encFrom <$fromMail>",
    'Reply-To: ' . '=?UTF-8?B?' . base64_encode($name) . "?= <$email>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: napfgespraeche-kontakt',
];

$sent = @mail($to, $encSubject, $body, implode("\r\n", $headers), '-f ' . $fromMail);
if (!$sent) fail(500, 'Die Nachricht konnte nicht gesendet werden. Bitte versuche es später erneut oder schreib uns direkt per E-Mail.');

echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
