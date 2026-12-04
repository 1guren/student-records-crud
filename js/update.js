
function startEdit(id) {
    const student = students.find(
        s => Number(s.id) === Number(id)
    );

    if (!student) {
        alert("Student not found.");
        return;
    }

    document.getElementById("student-id").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("course").value = student.course;
    document.getElementById("year").value = student.year_level;

    document.getElementById("save-btn").textContent = "Update Student";
    document.getElementById("cancel-btn").hidden = false;
}

async function updateStudent(id, data) {
    try {
        const result = await apiRequest(
            "update.php",
            "PUT",
            {
                id: Number(id),
                ...data
            }
        );

        if (!result.success) {
            alert(result.message || "Unable to update student.");
            return;
        }

        alert("Student updated successfully!");

        resetForm();
        await renderTable();

    } catch (error) {
        console.error(error);
        alert("Error updating student.");
    }
}

// Cancel editing
document.getElementById("cancel-btn").addEventListener("click", () => {
    resetForm();
});
