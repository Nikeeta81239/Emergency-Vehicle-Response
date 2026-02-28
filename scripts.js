// Function to display the current time
function updateTime() {
  const currentTimeElement = document.getElementById('currentTime');
  if (currentTimeElement) {
    const now = new Date();
    const time = now.toLocaleTimeString();
    currentTimeElement.textContent = `Current Time: ${time}`;
  }
}

// Update time every second if the element exists
if (document.getElementById('currentTime')) {
  setInterval(updateTime, 1000);
  updateTime();
}

// Function to update traffic and emergency alerts
function updateDashboard() {
  // Update traffic status
  const trafficStatus = document.getElementById('traffic-status');
  if (trafficStatus) {
    trafficStatus.textContent = "Normal, no disruptions.";
  }

  // Update emergency alerts
  const emergencyAlerts = document.getElementById('emergency-alerts');
  const alerts = [
    "Accident reported at Main Street. Please avoid.",
    "Emergency vehicle en route to Hospital Avenue."
  ];
  if (emergencyAlerts) {
    emergencyAlerts.textContent = alerts.length > 0 ? alerts.join(' ') : "No new alerts.";
  }

  // Populate alert list
  const alertsList = document.getElementById('alerts-list');
  if (alertsList) {
    alertsList.innerHTML = alerts.length > 0 ? alerts.map(alert => `<div class="alert-item">${alert}</div>`).join('') : "No active alerts.";
  }
}

// Call the functions when the page loads
window.onload = function () {
  updateDashboard(); // Initial data update

  // Update dashboard every 5 seconds if on dashboard page
  if (document.getElementById('traffic-status')) {
    setInterval(updateDashboard, 5000);
  }
};

// Add form submission handler
document.getElementById('contact-form')?.addEventListener('submit', function (event) {
  event.preventDefault(); // Prevent actual form submission

  // Get the form data
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Show the success pop-up
  showSuccessAlert(name, email, message);
});

// Function to show a custom success alert modal
function showSuccessAlert(name, email, message) {
  const modal = document.createElement('div');
  modal.id = 'alert-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <h3>Thank You, ${name}!</h3>
      <p>Your message has been received.</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong> ${message}</p>
      <button onclick="closeAlert()">Close</button> <!-- Corrected button -->
    </div>
  `;
  document.body.appendChild(modal);

  // Display the modal
  modal.style.display = 'flex';
}

// Function to close the modal
function closeAlert() {
  const modal = document.getElementById('alert-modal');
  if (modal) {
    modal.style.display = 'none';
    modal.remove();
  }
}
