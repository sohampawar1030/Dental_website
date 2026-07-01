import { Router } from 'express';
import crypto from 'crypto';
import pool from '../db.js';

const router = Router();

const sessions = new Map();

const treatments = [
  'General Consultation',
  'Oral Surgery',
  'Dental Implants',
  'Maxillofacial Surgery',
  'Cosmetic Dentistry',
];

const timeSlots = [
  'Morning (9:00 AM - 12:00 PM)',
  'Afternoon (12:00 PM - 2:00 PM)',
  'Evening (4:30 PM - 8:30 PM)',
];

function getIntent(input) {
  const msg = input.toLowerCase().trim();

  if (/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening)|hii|hiii|hlo|helo|yo|sup|gm|ga|ge|gn)$/i.test(msg))
    return 'greeting';

  if (/\b(book|appointment|schedule|booking|appoint|fix|slot)\b/i.test(msg) && !/cancel/i.test(msg))
    return 'book_appointment';

  if (/\b(cancel|cancelled|cancellation|delete)\b/i.test(msg))
    return 'cancel_appointment';

  if (/\b(oral[\s-]?surgery|wisdom\s*tooth|extraction|tooth\s*remov|impacted)\b/i.test(msg))
    return 'oral_surgery';

  if (/\b(implant|dental\s*implant|artificial\s*tooth|missing\s*tooth|false\s*tooth)\b/i.test(msg))
    return 'implants';

  if (/\b(maxillofacial|jaw\s*surgery|jaw\s*pain|facial\s*(trauma|pain|surgery)|tmj)\b/i.test(msg))
    return 'maxillofacial';

  if (/\b(cosmetic|smile\s*(makeover|design|enhance)|whiten|veneers|bonding|aesthetic)\b/i.test(msg))
    return 'cosmetic';

  if (/\b(treatment|service|offer|specialit|procedure|what.*do|what.*treat)\b/i.test(msg))
    return 'treatments';

  if (/\b(dr\.?\s*akanksha|doctor|surgeon|who.*is|qualification|experience|about.*dr)\b/i.test(msg))
    return 'doctor';

  if (/\b(hour|timing|open|close|time|when|operating|working\s*hours|clinic\s*time)\b/i.test(msg))
    return 'hours';

  if (/\b(address|location|where|clinic\s*address|reach|map|directions)\b/i.test(msg))
    return 'location';

  if (/\b(phone|call|contact|mobile|whatsapp|reach.*us|contact.*number)\b/i.test(msg))
    return 'contact';

  if (/\b(cost|price|fee|charges|rate|how\s*much|expensive|cheap|afford)\b/i.test(msg))
    return 'cost';

  if (/\b(insurance|claim|cover|medical\s*claim|cashless)\b/i.test(msg))
    return 'insurance';

  if (/\b(pain|hurt|anesthesia|numb|painless|comfort|sedation)\b/i.test(msg))
    return 'pain';

  if (/\b(recovery|heal|after|post[\s-]?op|recover|downtime|rest)\b/i.test(msg))
    return 'recovery';

  if (/\b(thanks|thank\s*you|thankful|grateful|appreciate|thx|ty)\b/i.test(msg))
    return 'thanks';

  if (/\b(bye|goodbye|see\s*you|take\s*care|cya|tata)\b/i.test(msg))
    return 'bye';

  if (/\b(price|rate|cost|kitna|kithe|kay|kasa)\b/i.test(msg))
    return 'cost';

  return 'unknown';
}

function getGreeting() {
  const hour = new Date().getHours();
  let timeGreet = 'Hello';
  if (hour < 12) timeGreet = 'Good Morning';
  else if (hour < 17) timeGreet = 'Good Afternoon';
  else timeGreet = 'Good Evening';

  return `${timeGreet}! 👋 Welcome to **Ankur Dental Clinic**. I'm your virtual assistant.\n\nI can help you with:\n🦷 Book an appointment\n❓ Answer questions about treatments\n📍 Clinic info & directions\n💬 Any other queries\n\nHow can I assist you today?`;
}

function getDoctorInfo() {
  return `**Dr. Akanksha Auti** 🩺\n━━━━━━━━━━━━━━━━\n**Qualifications:** BDS, MDS\n**Specialty:** Oral & Maxillofacial Surgeon & Implantologist\n**Experience:** 15+ years\n\nDr. Akanksha is dedicated to advanced oral surgery, dental implants, and comprehensive dental care with a patient-focused approach.\n\nWould you like to book a consultation with her?`;
}

function getTreatments() {
  return `**Our Treatments** 🦷\n━━━━━━━━━━━━━━━━\n\n1️⃣ **Oral Surgery** — Wisdom tooth removal, extractions & more\n2️⃣ **Dental Implants** — Permanent tooth replacement\n3️⃣ **Maxillofacial Surgery** — Jaw correction & facial trauma\n4️⃣ **Cosmetic Dentistry** — Smile makeovers & whitening\n\nEach treatment is performed with advanced technology and personalized care.\n\nReply with a treatment name to learn more, or say *"book"* to schedule an appointment!`;
}

function getHours() {
  return `**Clinic Hours** 🕐\n━━━━━━━━━━━━━━━━\n**Monday - Saturday:** 9:00 AM - 8:30 PM\n**Sunday:** Closed\n\nWe recommend booking an appointment in advance to avoid wait times.`;
}

function getLocation() {
  return `**Our Location** 📍\n━━━━━━━━━━━━━━━━\n**Address:** Shop No. 2/3, Suvarnakar Samaj, Raigad Chowk, Pawan Nagar, Nashik, Maharashtra 422008\n\n**Landmark:** Near Raigad Chowk, Pawan Nagar\n\n📞 Call us: +918668521547\n💬 WhatsApp: +918668521547`;
}

function getContact() {
  return `**Contact Us** 📞\n━━━━━━━━━━━━━━━━\n📞 Phone: +918668521547\n💬 WhatsApp: +918668521547\n📧 Email: info@ankurdental.com\n\nYou can also visit our clinic directly or book an appointment through me!`;
}

function getCost() {
  return `**Treatment Costs** 💰\n━━━━━━━━━━━━━━━━\nThe cost depends on the specific treatment and case complexity. We offer:\n\n✅ Transparent pricing\n✅ Free initial consultation\n✅ Flexible payment options\n\nFor an accurate estimate, please visit the clinic for a consultation. Would you like to *book an appointment*?`;
}

function getInsurance() {
  return `**Insurance & Claims** 📋\n━━━━━━━━━━━━━━━━\nYes, we accept various insurance plans. Please bring your insurance card to your appointment and we'll assist you with the claim process.\n\nFor specific coverage details, feel free to call us at +918668521547.`;
}

function getPainInfo() {
  return `**Pain-Free Treatment** 💊\n━━━━━━━━━━━━━━━━\nAt Ankur Dental Clinic, your comfort is our priority:\n✅ Advanced anesthesia techniques\n✅ Minimally invasive procedures\n✅ Sedation options available\n✅ Post-op pain management plan\n\nMost patients report minimal to no discomfort during and after procedures.`;
}

function getRecoveryInfo() {
  return `**Recovery & Aftercare** ⚕️\n━━━━━━━━━━━━━━━━\nRecovery time varies by treatment:\n\n🦷 **Oral Surgery:** 3-7 days\n🦷 **Dental Implants:** 3-6 months (full healing)\n🦷 **Maxillofacial Surgery:** 2-4 weeks\n🦷 **Cosmetic Dentistry:** 1-3 days\n\nWe provide detailed aftercare instructions and follow-up support for every patient.`;
}

function getOralSurgery() {
  return `**Oral Surgery** 🏥\n━━━━━━━━━━━━━━━━\n🔹 Wisdom tooth removal\n🔹 Impacted tooth treatment\n🔹 Surgical extraction\n🔹 Oral infection treatment\n\n**Benefits:** Painless extraction, fast recovery, prevention of future issues.\n\nWould you like to *book a consultation* for oral surgery?`;
}

function getImplants() {
  return `**Dental Implants** 🦷\n━━━━━━━━━━━━━━━━\n🔹 Single & multiple tooth replacement\n🔹 Full mouth rehabilitation\n🔹 Implant-supported dentures\n\n**Benefits:** Permanent solution, natural chewing, preserves jawbone.\n\n**Procedure:** Titanium posts placed in jawbone → healing → custom crown attached.\n\nWould you like to *book a consultation* for implants?`;
}

function getMaxillofacial() {
  return `**Maxillofacial Surgery** 🏥\n━━━━━━━━━━━━━━━━\n🔹 Jaw correction surgery\n🔹 Facial trauma treatment\n🔹 Facial reconstruction\n🔹 TMJ disorders\n\n**Benefits:** Corrects bite issues, improves facial symmetry, restores normal function.\n\nWould you like to *book a consultation*?`;
}

function getCosmetic() {
  return `**Cosmetic Dentistry** ✨\n━━━━━━━━━━━━━━━━\n🔹 Smile enhancement\n🔹 Teeth whitening\n🔹 Veneers & bonding\n🔹 Complete smile makeover\n\n**Benefits:** Brighter smile, corrects chips/gaps, boosts confidence.\n\nWould you like to *book a consultation* for cosmetic dentistry?`;
}

function getFaqSuggestions() {
  return [
    'Book Appointment',
    'Our Treatments',
    'Clinic Hours',
    'Location',
    'Contact Us',
  ];
}

function getBookingSuggestions() {
  return ['Yes, book now', 'Tell me about treatments', 'Clinic hours', 'Location'];
}

router.post('/message', async (req, res) => {
  try {
    const { message, session_id } = req.body;
    const sessionId = session_id || crypto.randomUUID();

    if (!sessions.has(sessionId)) {
      sessions.set(sessionId, { step: 'idle', data: {} });
    }

    const session = sessions.get(sessionId);
    const intent = getIntent(message);

    let reply = '';
    let suggestions = [];
    let bookingComplete = false;

    const clearSession = () => {
      session.step = 'idle';
      session.data = {};
    };

    if (session.step === 'awaiting_name') {
      session.data.patient_name = message.trim();
      session.step = 'awaiting_phone';
      reply = `Nice to meet you, **${session.data.patient_name}**! 📱\n\nPlease share your **phone number** so we can reach you.`;
      suggestions = [];
    }

    else if (session.step === 'awaiting_phone') {
      const phone = message.replace(/[\s\-\(\)]/g, '');
      if (/^\+?\d{10,12}$/.test(phone)) {
        session.data.phone_number = phone;
        session.step = 'awaiting_date';
        reply = 'Great! Now please tell me your **preferred date** for the appointment 📅\n\n(e.g., *tomorrow*, *15 July*, or a specific date)';
        suggestions = ['Tomorrow', 'Next Monday', 'This Friday'];
      } else {
        reply = 'Please share a **valid phone number** (10 digits) 📱';
      }
    }

    else if (session.step === 'awaiting_date') {
      let dateStr = message.trim().toLowerCase();
      let appointmentDate;

      if (dateStr === 'tomorrow') {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        appointmentDate = d.toISOString().split('T')[0];
      } else if (dateStr === 'today') {
        appointmentDate = new Date().toISOString().split('T')[0];
      } else if (/next\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i.test(dateStr)) {
        const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const targetDay = dateStr.replace('next ', '').trim();
        const targetIndex = days.indexOf(targetDay);
        if (targetIndex !== -1) {
          const d = new Date();
          const currentDay = d.getDay();
          let diff = targetIndex - currentDay;
          if (diff <= 0) diff += 7;
          d.setDate(d.getDate() + diff);
          appointmentDate = d.toISOString().split('T')[0];
        }
      } else {
        const parsed = new Date(dateStr);
        if (!isNaN(parsed.getTime())) {
          appointmentDate = parsed.toISOString().split('T')[0];
        }
      }

      if (appointmentDate) {
        session.data.appointment_date = appointmentDate;
        session.step = 'awaiting_time';
        reply = 'What **time** works best for you? ⏰\n\nChoose a slot:';
        suggestions = ['Morning (9-12)', 'Afternoon (12-2)', 'Evening (4:30-8:30)'];
      } else {
        reply = "I couldn't understand that date. Please tell me like:\n- *Tomorrow*\n- *Next Monday*\n- *15 July*\n- Or any specific date 📅";
        suggestions = ['Tomorrow', 'Next Monday'];
      }
    }

    else if (session.step === 'awaiting_time') {
      const msg = message.toLowerCase();
      let timeSlot;
      if (/(morning|9\s*am|9\s*to\s*12)/i.test(msg)) timeSlot = timeSlots[0];
      else if (/(afternoon|12\s*pm|12\s*to\s*2)/i.test(msg)) timeSlot = timeSlots[1];
      else if (/(evening|4\s*pm|4:30|8\s*pm)/i.test(msg)) timeSlot = timeSlots[2];
      else timeSlot = message.trim();

      session.data.preferred_time = timeSlot;
      session.step = 'awaiting_treatment';
      reply = 'Which **treatment** are you looking for? 🦷';
      suggestions = treatments.map(t => t.replace(/\(.*\)/, '').trim());
    }

    else if (session.step === 'awaiting_treatment') {
      const msg = message.toLowerCase();
      let matchedTreatment = treatments[0];
      for (const t of treatments) {
        if (msg.includes(t.toLowerCase().substring(0, 5))) {
          matchedTreatment = t;
          break;
        }
      }
      if (/(consultation|general)/i.test(msg)) matchedTreatment = treatments[0];
      else if (/(oral|surgery|wisdom|extraction)/i.test(msg)) matchedTreatment = treatments[1];
      else if (/(implant)/i.test(msg)) matchedTreatment = treatments[2];
      else if (/(maxillo|jaw|facial)/i.test(msg)) matchedTreatment = treatments[3];
      else if (/(cosmetic|smile|whiten|veneer)/i.test(msg)) matchedTreatment = treatments[4];

      session.data.treatment = matchedTreatment;
      session.step = 'confirming';

      const dateObj = new Date(session.data.appointment_date);
      const formattedDate = dateObj.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

      reply = `**Please confirm your appointment:** 📋\n━━━━━━━━━━━━━━━━\n👤 **Name:** ${session.data.patient_name}\n📱 **Phone:** ${session.data.phone_number}\n📅 **Date:** ${formattedDate}\n⏰ **Time:** ${session.data.preferred_time}\n🦷 **Treatment:** ${session.data.treatment}\n━━━━━━━━━━━━━━━━\n\nIs everything correct?`;
      suggestions = ['Yes, confirm ✅', 'No, start over 🔄'];
    }

    else if (session.step === 'confirming') {
      if (/^(yes|yeah|confirm|correct|yep|sure|ok|done|submit)/i.test(message)) {
        const id = crypto.randomUUID();
        await pool.query(
          `INSERT INTO appointments (id, patient_name, phone_number, email, appointment_date, preferred_time, treatment, message, status, created_by_admin)
           VALUES (?, ?, ?, '', ?, ?, ?, 'Booked via Chatbot', 'pending', TRUE)`,
          [id, session.data.patient_name, session.data.phone_number, session.data.appointment_date, session.data.preferred_time, session.data.treatment]
        );
        clearSession();
        bookingComplete = true;
        reply = `✅ **Appointment Booked Successfully!** 🎉\n━━━━━━━━━━━━━━━━\n\nYour appointment request has been submitted. Our team will contact you at **${session.data.phone_number}** to confirm.\n\n**ID:** ${id.split('-')[0]}\n\nThank you for choosing **Ankur Dental Clinic**! 😊\n\nIs there anything else I can help you with?`;
        suggestions = ['Book another', 'Clinic hours', 'Location', 'No, thanks'];
      } else {
        clearSession();
        reply = "No problem! Let's start fresh. Please tell me your **name** to book an appointment 👤";
        suggestions = [];
        session.step = 'awaiting_name';
      }
    }

    else {
      switch (intent) {
        case 'greeting':
          reply = getGreeting();
          suggestions = getFaqSuggestions();
          break;

        case 'book_appointment':
          reply = 'Sure! I\'d be happy to help you book an appointment. 😊\n\nFirst, could you please tell me your **name**?';
          session.step = 'awaiting_name';
          session.data = {};
          suggestions = [];
          break;

        case 'cancel_appointment':
          reply = 'To cancel an appointment, please visit the **My Bookings** page or call us directly at 📞 +918668521547.\n\nDo you need help with anything else?';
          suggestions = getFaqSuggestions();
          break;

        case 'oral_surgery':
          reply = getOralSurgery();
          suggestions = ['Book consultation', 'Our Treatments', 'Cost estimate'];
          break;

        case 'implants':
          reply = getImplants();
          suggestions = ['Book consultation', 'Cost estimate', 'Our Treatments'];
          break;

        case 'maxillofacial':
          reply = getMaxillofacial();
          suggestions = ['Book consultation', 'Our Treatments', 'Clinic hours'];
          break;

        case 'cosmetic':
          reply = getCosmetic();
          suggestions = ['Book consultation', 'Cost estimate', 'Our Treatments'];
          break;

        case 'treatments':
          reply = getTreatments();
          suggestions = ['Oral Surgery', 'Dental Implants', 'Book Appointment'];
          break;

        case 'doctor':
          reply = getDoctorInfo();
          suggestions = ['Book Appointment', 'Our Treatments', 'Clinic hours'];
          break;

        case 'hours':
          reply = getHours();
          suggestions = ['Book Appointment', 'Location', 'Contact Us'];
          break;

        case 'location':
          reply = getLocation();
          suggestions = ['Book Appointment', 'Clinic hours', 'Contact Us'];
          break;

        case 'contact':
          reply = getContact();
          suggestions = ['Book Appointment', 'Location', 'Our Treatments'];
          break;

        case 'cost':
          reply = getCost();
          suggestions = ['Book Appointment', 'Our Treatments', 'Contact Us'];
          break;

        case 'insurance':
          reply = getInsurance();
          suggestions = ['Book Appointment', 'Contact Us', 'Cost'];
          break;

        case 'pain':
          reply = getPainInfo();
          suggestions = ['Book Appointment', 'Our Treatments', 'Recovery'];
          break;

        case 'recovery':
          reply = getRecoveryInfo();
          suggestions = ['Book Appointment', 'Pain management', 'Our Treatments'];
          break;

        case 'thanks':
          reply = 'You\'re most welcome! 😊\n\nAt **Ankur Dental Clinic**, your smile is our priority. If you ever need anything, I\'m here to help!\n\nHave a great day! 🌟';
          suggestions = ['Book Appointment', 'Our Treatments', 'Clinic hours'];
          break;

        case 'bye':
          reply = 'Goodbye! 👋 Take care of your smile! 😊\n\nVisit us again at **Ankur Dental Clinic**.\n\n🦷 Dr. Akanksha Auti & Team';
          suggestions = ['Book Appointment', 'Our Treatments', 'Contact Us'];
          break;

        default:
          reply = `I'm not sure I understood that. 🤔\n\nHere's what I can help you with:\n\n🦷 **Book an appointment**\n❓ Answer questions about our treatments\n📍 Clinic location & hours\n💰 Cost & insurance info\n\nPlease choose an option below or type your question!`;
          suggestions = getFaqSuggestions();
          break;
      }
    }

    res.json({
      reply,
      suggestions,
      booking_complete: bookingComplete,
      session_id: sessionId,
    });

  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ reply: 'Sorry, something went wrong. Please try again.' });
  }
});

export default router;
