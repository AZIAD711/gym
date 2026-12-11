const STORAGE_KEY = 'fitness_club_appointments';

const form = document.getElementById('appointmentForm');
const submitBtn = form.querySelector('.submit-btn');

// Create status text and an Export to Excel button below the submit button
const statusEl = document.createElement('p');
statusEl.style.marginTop = '0.75rem';
statusEl.style.fontSize = '0.9rem';
statusEl.style.fontWeight = '600';
statusEl.style.color = '#334155';

const exportBtn = document.createElement('button');
exportBtn.type = 'button';
exportBtn.textContent = 'Export All to Excel (.xlsx)';
exportBtn.style.width = '100%';
exportBtn.style.marginTop = '0.75rem';
exportBtn.style.padding = '0.85rem';
exportBtn.style.backgroundColor = '#0f172a';
exportBtn.style.color = '#ffffff';
exportBtn.style.fontSize = '0.95rem';
exportBtn.style.fontWeight = '700';
exportBtn.style.fontFamily = 'inherit';
exportBtn.style.border = 'none';
exportBtn.style.borderRadius = '8px';
exportBtn.style.cursor = 'pointer';

submitBtn.insertAdjacentElement('afterend', statusEl);
statusEl.insertAdjacentElement('afterend', exportBtn);

function getSavedAppointments() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function updateStatus(message, color = '#059669') {
  const count = getSavedAppointments().length;
  statusEl.style.color = color;
  statusEl.textContent = `${message} (${count} saved locally)`;
}

// Show existing saved count on page load
updateStatus('Ready', '#334155');

// 1. Auto-save on form submit (no file download here)
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const newEntry = {
    'Full Name': formData.get('name'),
    'Email': formData.get('email'),
    'Phone': formData.get('phone'),
    'Date of Birth': formData.get('dob'),
    'Appointment Date': formData.get('appointment-date'),
    'Appointment Time': formData.get('appointment-time'),
    'Saved At': new Date().toLocaleString()
  };

  const appointments = getSavedAppointments();
  appointments.push(newEntry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));

  updateStatus('Appointment saved automatically');
  this.reset();
});

// 2. Export all saved entries to one Excel file when clicked
exportBtn.addEventListener('click', function () {
  const appointments = getSavedAppointments();

  if (appointments.length === 0) {
    updateStatus('No appointments to export yet', '#dc2626');
    return;
  }

  const worksheet = XLSX.utils.json_to_sheet(appointments);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Appointments');

  XLSX.writeFile(workbook, 'Fitness_Club_Appointments.xlsx');
  updateStatus('Excel file exported');
});