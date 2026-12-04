
<?php
require_once '../config/db.php';

// Allow PUT method only
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Get JSON input
$data = getJsonInput();

$id = filter_var($data['id'] ?? null, FILTER_VALIDATE_INT);
$name = trim((string)($data['name'] ?? ''));
$course = trim((string)($data['course'] ?? ''));
$year_level = filter_var($data['year_level'] ?? null, FILTER_VALIDATE_INT);

// Validate inputs
if (
    !$id ||
    $name === '' ||
    $course === '' ||
    $year_level === false ||
    $year_level < 1 ||
    $year_level > 5
) {
    respond([
        'success' => false,
        'message' => 'Invalid student information'
    ], 400);
}

try {
    // Check if student exists
    $check = $pdo->prepare(
        "SELECT id FROM students WHERE id = ?"
    );
    $check->execute([$id]);

    if (!$check->fetch()) {
        respond([
            'success' => false,
            'message' => 'Student not found'
        ], 404);
    }

    // Update student record
    $stmt = $pdo->prepare(
        "UPDATE students
         SET name = ?, course = ?, year_level = ?
         WHERE id = ?"
    );

    $stmt->execute([
        $name,
        $course,
        $year_level,
        $id
    ]);

    respond([
        'success' => true,
        'message' => 'Student updated successfully'
    ]);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Database error'
    ], 500);
}
