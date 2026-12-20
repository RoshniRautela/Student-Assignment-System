export function isStorageAvailable() {
  try {
    const k = '__storage_test__'
    localStorage.setItem(k, k)
    localStorage.removeItem(k)
    return true
  } catch {
    return false
  }
}

export function resetAppData() {
  localStorage.removeItem('assignments')
  localStorage.removeItem('submissions')
  localStorage.removeItem('currentUserId')
}