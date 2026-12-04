<?php
require_once __DIR__ . "/../config/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    respond([
        "success" => false,
        "message" => "Method not allowed. Use GET."
    ], 405);
}

$search = isset($_GET["search"]) ? trim($_GET["search"]) : "";

try {
    if ($search !== "") {
        $sql = "SELECT id, name, course, year_level, created_at
                FROM students
                WHERE name LIKE :search OR course LIKE :search
                ORDER BY id ASC";
        $stmt = $pdo->prepare($sql);
        $likeTerm = "%" . $search . "%";
        $stmt->execute([":search" => $likeTerm]);
    } else {
        $sql = "SELECT id, name, course, year_level, created_at
                FROM students
                ORDER BY id ASC";
        $stmt = $pdo->query($sql);
    }

    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);

    respond([
        "success" => true,
        "data" => $students
    ], 200);
} catch (PDOException $e) {
    respond([
        "success" => false,
        "message" => "Failed to fetch student records."
    ], 500);
}