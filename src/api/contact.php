<?php
declare(strict_types=1);

/**
 * Endpoint formulaire de contact — o2switch (PHP 8+)
 * Sécurité : validation stricte, honeypot anti-spam, rate-limit par IP, protection CRLF.
 */

header('Content-Type: application/json; charset=utf-8');

$lang = (($_POST['lang'] ?? 'fr') === 'en') ? 'en' : 'fr';
$msg = [
    'fr' => [
        'method' => 'Méthode non autorisée.',
        'honeypot' => 'Merci pour votre message.',
        'rate' => 'Trop de demandes rapprochées. Merci de réessayer dans quelques minutes.',
        'fields' => 'Merci de vérifier les champs obligatoires (nom, e-mail valide et message).',
        'bad' => 'Requête invalide.',
        'fail' => "L'envoi a échoué. Merci d'écrire directement à contact@leclosdebaronsurodon.com.",
        'ok' => 'Votre message a bien été transmis à Stéphanie & Cyril.',
    ],
    'en' => [
        'method' => 'Method not allowed.',
        'honeypot' => 'Thank you for your message.',
        'rate' => 'Too many requests. Please try again in a few minutes.',
        'fields' => 'Please check all required fields (name, valid email, and message).',
        'bad' => 'Invalid request.',
        'fail' => 'Sending failed. Please write directly to contact@leclosdebaronsurodon.com.',
        'ok' => 'Your message has been sent to Stéphanie & Cyril.',
    ],
][$lang];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => $msg['method']]);
    exit;
}

// 1. Honeypot anti-spam
if (!empty($_POST['website'])) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => $msg['honeypot']]);
    exit;
}

// 2. Rate-limiting basique (max 5 envois / 10 min par IP)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/leclos_rate_' . hash('sha256', $ip) . '.json';
$now = time();
$window = 600;
$history = [];
if (is_file($rateFile)) {
    $raw = file_get_contents($rateFile);
    $decoded = json_decode($raw ?: '[]', true);
    if (is_array($decoded)) {
        $history = array_values(array_filter($decoded, fn($ts) => is_int($ts) && ($now - $ts) < $window));
    }
}
if (count($history) >= 5) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'message' => $msg['rate']]);
    exit;
}

// 3. Validation & nettoyage des champs
$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$topic = trim((string)($_POST['topic'] ?? 'demande'));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || mb_strlen($name) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '' || mb_strlen($message) > 4000) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => $msg['fields']]);
    exit;
}

// Protection contre l'injection d'en-têtes SMTP
if (preg_match('/[\r\n]/', $name) || preg_match('/[\r\n]/', $email)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => $msg['bad']]);
    exit;
}

$to = 'contact@leclosdebaronsurodon.com';
$subject = '[Le Clos de Baron-sur-Odon][' . strtoupper($lang) . '] Nouveau message (' . preg_replace('/[^a-zA-Z0-9_-]/', '', $topic) . ')';
$body = "Langue : " . strtoupper($lang) . "\n"
      . "Nom : {$name}\n"
      . "E-mail : {$email}\n"
      . "Téléphone : " . ($phone !== '' ? $phone : 'Non renseigné') . "\n"
      . "Objet : {$topic}\n\n"
      . "Message :\n{$message}\n";

$headers = [
    'From: Le Clos de Baron-sur-Odon <no-reply@leclosdebaronsurodon.com>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));
if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => $msg['fail']]);
    exit;
}

$history[] = $now;
@file_put_contents($rateFile, json_encode($history));

echo json_encode(['ok' => true, 'message' => $msg['ok']]);
