<?php
// Member 5: Delete feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$id = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);

if ($id === false || $id < 1) {
    respond(['success' => false, 'message' => 'Invalid id'], 400);
}

try {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }
    respond(['success' => true]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}