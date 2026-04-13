<?php
/**
 * XBelka — Telegram proxy
 * Токен хранится ТОЛЬКО здесь, на сервере. В браузер не передаётся.
 *
 * Настройка:
 *   1. Скопируй config.example.php → config.php
 *   2. Пропиши BOT_TOKEN и ALLOWED_ORIGIN
 *   3. Убедись, что config.php недоступен снаружи (или вынеси за web-root)
 */

$cfgFile = __DIR__ . '/config.php';
if (!file_exists($cfgFile)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'description' => 'Server config missing. See api/config.example.php']);
    exit;
}
$cfg = require $cfgFile;

// ── CORS — разрешаем только свой домен ──────────────────────────────────────
$origin = $cfg['allowed_origin'] ?? '*';
header('Access-Control-Allow-Origin: ' . $origin);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST')    { http_response_code(405); echo json_encode(['ok'=>false,'description'=>'Method Not Allowed']); exit; }

// ── Входные данные ───────────────────────────────────────────────────────────
$body    = json_decode(file_get_contents('php://input'), true);
$chatId  = trim($body['chat_id'] ?? '');
$text    = trim($body['text']    ?? '');

if (!$chatId || !$text) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'description' => 'chat_id and text are required']);
    exit;
}

// ── Отправка в Telegram ──────────────────────────────────────────────────────
$token   = $cfg['bot_token'];
$apiUrl  = "https://api.telegram.org/bot{$token}/sendMessage";

$payload = json_encode(['chat_id' => $chatId, 'text' => $text, 'parse_mode' => 'HTML']);

$ctx = stream_context_create(['http' => [
    'method'  => 'POST',
    'header'  => "Content-Type: application/json\r\nContent-Length: " . strlen($payload),
    'content' => $payload,
    'timeout' => 10,
    'ignore_errors' => true,
]]);

$result = @file_get_contents($apiUrl, false, $ctx);

if ($result === false) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'description' => 'Could not reach Telegram API']);
    exit;
}

// Прозрачно передаём ответ Telegram клиенту (без токена)
echo $result;
