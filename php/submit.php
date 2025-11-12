<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Проверка метода запроса
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Метод не разрешен']);
    exit;
}

// Получение данных из формы
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$plan = isset($_POST['plan']) ? trim($_POST['plan']) : '';

// Валидация email
if (empty($email)) {
    http_response_code(400);
    echo json_encode(['error' => 'Email обязателен для заполнения']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Некорректный email адрес']);
    exit;
}

// Подготовка данных для сохранения
$data = [
    'email' => $email,
    'plan' => $plan ?: 'none',
    'date' => date('Y-m-d H:i:s'),
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
];

// Сохранение в файл (в продакшене лучше использовать базу данных)
$logFile = __DIR__ . '/../logs/submissions.log';
$logDir = dirname($logFile);

// Создание директории для логов, если её нет
if (!file_exists($logDir)) {
    mkdir($logDir, 0755, true);
}

// Запись в лог файл
$logEntry = json_encode($data, JSON_UNESCAPED_UNICODE) . "\n";
file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);

// Отправка email уведомления (опционально)
// Раскомментируйте и настройте, если нужна отправка email
/*
$to = 'your-email@example.com';
$subject = 'Новая заявка с лендинга';
$message = "Новая заявка:\n\n";
$message .= "Email: {$email}\n";
$message .= "Тариф: {$plan}\n";
$message .= "Дата: {$data['date']}\n";
$headers = "From: noreply@yourdomain.com\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

mail($to, $subject, $message, $headers);
*/

// Успешный ответ
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Спасибо! Мы свяжемся с вами в ближайшее время.'
]);
exit;
?>

