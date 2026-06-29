const https = require('https');

/**
 * Sends a WhatsApp notification for new demo requests using CallMeBot API.
 * For CallMeBot to work, the user needs to get a free API key:
 * 1. Add CallMeBot to contacts.
 * 2. Send "I allow callmebot to send me messages" via WhatsApp.
 * 3. Add WHATSAPP_PHONE and WHATSAPP_APIKEY to backend/.env.
 */
exports.sendWhatsAppNotification = async ({ name, email, phone, subject, message }) => {
  const whatsappPhone = process.env.WHATSAPP_PHONE || '923285599661'; // Default target number
  const apiKey = process.env.WHATSAPP_APIKEY;

  if (!apiKey) {
    console.log('⚠️ WhatsApp Notification skipped: WHATSAPP_APIKEY is not configured in backend/.env.');
    console.log('💡 How to activate free WhatsApp notifications:');
    console.log('   1. Add CallMeBot (+34 644 66 21 54 or check callmebot.com) to your WhatsApp contacts.');
    console.log('   2. Send the message: "I allow callmebot to send me messages" to the bot.');
    console.log('   3. Put WHATSAPP_APIKEY=your_key in your backend/.env.');
    console.log('   4. Put WHATSAPP_PHONE=923285599661 in your backend/.env.');
    return;
  }

  // Format WhatsApp message with markdown
  const textMessage = `*New Demo Request Booked!* 📚\n\n` +
    `👤 *Name:* ${name}\n` +
    `📧 *Email:* ${email}\n` +
    `📞 *Phone:* ${phone}\n` +
    `📖 *Course:* ${subject}\n` +
    `💬 *Message:* ${message || 'No additional message.'}`;

  // CallMeBot phone formatting: numbers only (remove plus sign, spaces, etc.)
  const formattedPhone = whatsappPhone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(textMessage);
  const url = `https://api.callmebot.com/whatsapp.php?phone=${formattedPhone}&text=${encodedText}&apikey=${apiKey}`;

  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      if (res.statusCode === 200) {
        console.log('✅ WhatsApp notification sent successfully to +', formattedPhone);
      } else {
        console.warn('❌ Failed to send WhatsApp notification. CallMeBot responded with status:', res.statusCode, data);
      }
    });
  }).on('error', (err) => {
    console.error('❌ Error sending WhatsApp notification:', err.message);
  });
};
