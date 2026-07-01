import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'sohamsp1030@gmail.com',
    pass: 'gnnq wvsu gplk ivhz',
  },
});

const CLINIC_NAME = 'Ankur Dental Clinic';
const CLINIC_PHONE = '+918668521547';
const CLINIC_ADDRESS = 'Shop No. 2/3, Suvarnakar Samaj, Raigad Chowk, Pawan Nagar, Nashik, Maharashtra 422008';

function baseTemplate(title, content) {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Inter',sans-serif;background:#f4f6f9;padding:20px}
  .container{max-width:560px;margin:0 auto}
  .header{background:linear-gradient(135deg,#1e3a5f,#2563eb);border-radius:20px 20px 0 0;padding:32px 28px;text-align:center}
  .header h1{font-family:'Playfair Display',serif;font-size:22px;color:#fff;font-weight:600}
  .header p{font-size:12px;color:#93c5fd;margin-top:4px}
  .body{background:#fff;padding:28px;border-radius:0 0 20px 20px}
  .badge{display:inline-block;padding:6px 16px;border-radius:20px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px}
  .badge-pending{background:#fef3c7;color:#d97706}
  .badge-approved{background:#d1fae5;color:#059669}
  .badge-rejected{background:#fee2e2;color:#dc2626}
  .badge-completed{background:#dbeafe;color:#2563eb}
  h2{font-size:20px;color:#1e293b;margin-bottom:16px}
  .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
  .info-item{background:#f8fafc;border-radius:12px;padding:12px}
  .info-item .label{font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:600}
  .info-item .value{font-size:14px;color:#1e293b;font-weight:600;margin-top:4px}
  .info-item.full{grid-column:1/-1}
  .divider{border:none;border-top:1px solid #e2e8f0;margin:20px 0}
  .btn{display:inline-block;padding:12px 28px;border-radius:12px;font-size:14px;font-weight:600;text-decoration:none;color:#fff;background:linear-gradient(135deg,#2563eb,#1d4ed8)}
  .footer{text-align:center;padding:20px;color:#94a3b8;font-size:12px;line-height:1.8}
  .footer strong{color:#64748b}
  .icon{font-size:28px;margin-bottom:8px}
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <p style="font-size:32px;margin-bottom:8px">🦷</p>
    <h1>${CLINIC_NAME}</h1>
    <p>Dr. Akanksha Auti — BDS, MDS</p>
  </div>
  <div class="body">
    ${content}
  </div>
  <div class="footer">
    <p><strong>${CLINIC_NAME}</strong></p>
    <p>${CLINIC_ADDRESS}</p>
    <p>📞 ${CLINIC_PHONE} | 📧 info@ankurdental.com</p>
    <p style="margin-top:8px">© ${new Date().getFullYear()} Ankur Dental Clinic. All rights reserved.</p>
  </div>
</div>
</body>
</html>`;
}

export async function sendBookingConfirmation(appointment) {
  const date = new Date(appointment.appointment_date).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const time = appointment.preferred_time;

  const content = `
    <div style="text-align:center;margin-bottom:20px">
      <div style="font-size:48px;margin-bottom:12px">📋</div>
      <h2>Appointment Booked Successfully!</h2>
      <p style="color:#64748b;font-size:14px">Your appointment request has been received.</p>
      <span class="badge badge-pending" style="margin-top:12px">⏳ Pending Confirmation</span>
    </div>
    <hr class="divider">
    <h3 style="font-size:16px;color:#1e293b;margin-bottom:12px">Appointment Details</h3>
    <div class="info-grid">
      <div class="info-item full">
        <div class="label">Patient Name</div>
        <div class="value">${appointment.patient_name}</div>
      </div>
      <div class="info-item">
        <div class="label">Date</div>
        <div class="value">${date}</div>
      </div>
      <div class="info-item">
        <div class="label">Time</div>
        <div class="value">${time}</div>
      </div>
      <div class="info-item">
        <div class="label">Treatment</div>
        <div class="value">${appointment.treatment}</div>
      </div>
      <div class="info-item">
        <div class="label">Status</div>
        <div class="value" style="color:#d97706">Pending</div>
      </div>
    </div>
    <hr class="divider">
    <p style="font-size:13px;color:#64748b;text-align:center">
      Our team will contact you at <strong>${appointment.phone_number}</strong> to confirm your appointment.<br>
      If you need to make any changes, please call us.
    </p>
  `;

  const mailOptions = {
    from: `"${CLINIC_NAME}" <sohamsp1030@gmail.com>`,
    to: appointment.email,
    subject: `✅ Appointment Booked — ${CLINIC_NAME}`,
    html: baseTemplate('Booking Confirmed', content),
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Booking confirmation sent to', appointment.email);
  } catch (err) {
    console.error('Email send error:', err.message);
  }

  const doctorMail = {
    from: `"${CLINIC_NAME} Bot" <sohamsp1030@gmail.com>`,
    to: 'sohamsp1030@gmail.com',
    subject: `🔔 New Booking — ${appointment.patient_name}`,
    html: baseTemplate('New Booking Alert', `
      <div style="text-align:center;margin-bottom:20px">
        <div style="font-size:48px;margin-bottom:12px">🔔</div>
        <h2>New Appointment Booking!</h2>
      </div>
      <hr class="divider">
      <div class="info-grid">
        <div class="info-item full">
          <div class="label">Patient Name</div>
          <div class="value">${appointment.patient_name}</div>
        </div>
        <div class="info-item">
          <div class="label">Phone</div>
          <div class="value">${appointment.phone_number}</div>
        </div>
        <div class="info-item">
          <div class="label">Email</div>
          <div class="value">${appointment.email || '—'}</div>
        </div>
        <div class="info-item">
          <div class="label">Date</div>
          <div class="value">${date}</div>
        </div>
        <div class="info-item">
          <div class="label">Time</div>
          <div class="value">${time}</div>
        </div>
        <div class="info-item full">
          <div class="label">Treatment</div>
          <div class="value">${appointment.treatment}</div>
        </div>
      </div>
      <div style="text-align:center;margin-top:16px">
        <p style="font-size:13px;color:#64748b">Login to admin dashboard to manage this booking.</p>
      </div>
    `),
  };

  try {
    await transporter.sendMail(doctorMail);
    console.log('Doctor notified');
  } catch (err) {
    console.error('Doctor email error:', err.message);
  }
}

export async function sendStatusUpdate(appointment, newStatus) {
  const date = new Date(appointment.appointment_date).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  let badge, title, message, icon;
  if (newStatus === 'approved') {
    badge = 'badge-approved';
    title = 'Appointment Approved ✅';
    message = 'Great news! Your appointment has been confirmed. Please visit us at the scheduled time.';
    icon = '✅';
  } else if (newStatus === 'rejected') {
    badge = 'badge-rejected';
    title = 'Appointment Rejected ❌';
    message = 'Unfortunately, your appointment request could not be approved. Please contact us for more information.';
    icon = '❌';
  } else if (newStatus === 'completed') {
    badge = 'badge-completed';
    title = 'Treatment Completed 🎉';
    message = 'Your treatment has been marked as completed. Thank you for choosing Ankur Dental Clinic!';
    icon = '🎉';
  } else {
    return;
  }

  const content = `
    <div style="text-align:center;margin-bottom:20px">
      <div style="font-size:48px;margin-bottom:12px">${icon}</div>
      <h2>${title}</h2>
      <p style="color:#64748b;font-size:14px">${message}</p>
      <span class="badge ${badge}" style="margin-top:12px">${newStatus.toUpperCase()}</span>
    </div>
    <hr class="divider">
    <h3 style="font-size:16px;color:#1e293b;margin-bottom:12px">Appointment Details</h3>
    <div class="info-grid">
      <div class="info-item full">
        <div class="label">Patient Name</div>
        <div class="value">${appointment.patient_name}</div>
      </div>
      <div class="info-item">
        <div class="label">Date</div>
        <div class="value">${date}</div>
      </div>
      <div class="info-item">
        <div class="label">Time</div>
        <div class="value">${appointment.preferred_time}</div>
      </div>
      <div class="info-item">
        <div class="label">Treatment</div>
        <div class="value">${appointment.treatment}</div>
      </div>
      <div class="info-item">
        <div class="label">Status</div>
        <div class="value" style="color:${newStatus === 'approved' ? '#059669' : newStatus === 'rejected' ? '#dc2626' : '#2563eb'}">${newStatus}</div>
      </div>
    </div>
    ${newStatus === 'approved' ? `
    <hr class="divider">
    <div style="text-align:center;background:#f0fdf4;border-radius:12px;padding:16px">
      <p style="font-size:13px;color:#166534"><strong>📍 Visit Us</strong></p>
      <p style="font-size:12px;color:#166534;margin-top:4px">${CLINIC_ADDRESS}</p>
      <p style="font-size:12px;color:#166534">📞 ${CLINIC_PHONE}</p>
    </div>` : ''}
    <hr class="divider">
    <p style="font-size:13px;color:#64748b;text-align:center">
      If you have any questions, feel free to call us at <strong>${CLINIC_PHONE}</strong>.
    </p>
  `;

  const mailOptions = {
    from: `"${CLINIC_NAME}" <sohamsp1030@gmail.com>`,
    to: appointment.email,
    subject: `${icon} ${title} — ${CLINIC_NAME}`,
    html: baseTemplate(title, content),
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Status email (${newStatus}) sent to`, appointment.email);
  } catch (err) {
    console.error('Status email error:', err.message);
  }
}
