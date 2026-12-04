// Member 2 - Create feature
function resetForm() {
  document.getElementById('student-form').reset();
  document.getElementById('student-id').value = '';
  document.getElementById('save-btn').textContent = 'Add Student';
  document.getElementById('cancel-btn').hidden = true;
}

async function addStudent(student) {
  const result = await apiRequest('create.php', 'POST', student);
  if (!result.success) {
    alert(result.message || 'Could not add student');
    return false;
  }
  renderTable();
  return true;
}