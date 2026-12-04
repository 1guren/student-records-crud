let students = [];

const studentTableBody = document.getElementById("studentTable");
const searchInput = document.getElementById("search");

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

async function fetchStudents(searchQuery = "") {
    const queryParam = searchQuery.trim()
        ? `?search=${encodeURIComponent(searchQuery.trim())}`
        : "";

    const result = await apiRequest(`read.php${queryParam}`, "GET");

    if (!result || !result.success) {
        students = [];
        renderErrorRow(result?.message || "Failed to load student records.");
        return;
    }

    students = Array.isArray(result.data) ? result.data : [];
    renderTable(students);
}

function renderTable(rows = students) {
    if (!studentTableBody) return;
    const list = Array.isArray(rows) ? rows : students;
    if (!list.length) {
        studentTableBody.innerHTML = `
            <tr>
                <td colspan="5">No student records found.</td>
            </tr>
        `;
        return;
    }

studentTableBody.innerHTML = list
        .map(
            (student) => `
            <tr data-id="${escapeHtml(student.id)}">
                <td>${escapeHtml(student.id)}</td>
                <td>${escapeHtml(student.name)}</td>
                <td>${escapeHtml(student.course)}</td>
                <td>${escapeHtml(student.year_level)}</td>
                <td class="actions">
                    <button type="button" class="edit-btn" data-id="${escapeHtml(student.id)}">Edit</button>
                    <button type="button" class="delete-btn" data-id="${escapeHtml(student.id)}">Delete</button>
                </td>
            </tr>
        `
        )
        .join("");
}

function renderErrorRow(message) {
    if (!studentTableBody) return;
    studentTableBody.innerHTML = `
        <tr>
            <td colspan="5">${escapeHtml(message)}</td>
        </tr>
    `;
}

if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener("input", (event) => {
        clearTimeout(searchTimeout);
        const value = event.target.value;
        searchTimeout = setTimeout(() => {
            fetchStudents(value);
        }, 200);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    fetchStudents();
});