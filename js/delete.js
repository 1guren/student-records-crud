// Member 5 - Delete feature
async function deleteStudent(id) {
  if (!confirm('Delete this student?')) return;
  try {
    const result = await apiRequest('delete.php', 'DELETE', { id: Number(id) });
    if (!result.success) {
      alert(result.message || 'Delete failed');
      return;
    }
    renderTable();
  } catch (err) {
    alert('Something went wrong. Please try again.');
  }
}