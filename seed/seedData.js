require('dotenv').config();
const connectDB = require('../config/db');
const Category = require('../models/Category');
const Emergency = require('../models/Emergency');
const SafetyInstruction = require('../models/SafetyInstruction');

const categories = [
  ['Medical Emergencies', 'Ambulance, accidents and urgent medical assistance', 'heart'],
  ['Police and Security', 'Police, theft, assault and public safety', 'shield'],
  ['Fire and Rescue', 'Building fires, rescue and fire assistance', 'flame'],
  ['Natural Disasters', 'Flood, earthquake, cyclone and disaster response', 'cloud'],
  ['Women Safety', 'Support and protection for women in danger', 'users'],
  ['Child Safety', 'Child protection and missing children', 'baby'],
  ['Cybercrime', 'Online fraud, hacking and cyber harassment', 'laptop'],
  ['Transportation', 'Road, railway, air and marine emergencies', 'bus'],
  ['Other Emergencies', 'Gas, electricity, senior citizen and other assistance', 'alert']
];
const emergencies = [
  ['Integrated Emergency Response', '112', 'Police and Security', 'National emergency helpline for police, fire and medical assistance.', 'https://112.gov.in'],
  ['Disaster Emergency Assistance', '112', 'Natural Disasters', 'For immediate life-threatening emergencies. Follow official state and disaster-management alerts for local guidance.', 'https://112.gov.in'],
  ['Transport Emergency Assistance', '112', 'Transportation', 'For immediate life-threatening road or transport emergencies. Availability and specialist contacts vary by location.', 'https://112.gov.in'],
  ['Ambulance', '108', 'Medical Emergencies', 'Emergency ambulance service; availability varies by state.', 'https://nha.gov.in'],
  ['Ambulance Service', '102', 'Medical Emergencies', 'Medical transport and ambulance helpline; availability varies.', 'https://nhm.gov.in'],
  ['Police Emergency', '100', 'Police and Security', 'Legacy police emergency number; 112 is recommended where available.', 'https://digitalpolice.gov.in'],
  ['Fire Emergency', '101', 'Fire and Rescue', 'Fire emergency number; availability varies by location.', 'https://ndma.gov.in'],
  ['Women Helpline', '181', 'Women Safety', 'Women helpline; availability varies by state.', 'https://wcd.gov.in'],
  ['Child Helpline', '1098', 'Child Safety', 'Child helpline service for children in need of care and protection.', 'https://ncpcr.gov.in'],
  ['Cyber Financial Fraud Helpline', '1930', 'Cybercrime', 'Report cyber financial fraud promptly to the national cybercrime helpline.', 'https://cybercrime.gov.in'],
  ['LPG Gas Leakage Helpline', '1906', 'Other Emergencies', 'Central LPG emergency helpline for gas leakage incidents.', 'https://pib.gov.in'],
  ['Senior Citizens Helpline', '14567', 'Other Emergencies', 'National helpline for senior citizens; availability may vary.', 'https://socialjustice.gov.in']
];
const safety = [
  ['Fire', 'If a fire starts', ['Raise the alarm and call 112 or 101.', 'Stay low to avoid smoke and use stairs, not elevators.', 'Do not return inside until authorities declare it safe.'], 'https://ndma.gov.in'],
  ['Earthquake', 'During an earthquake', ['Drop, cover and hold on.', 'Stay away from windows and heavy objects.', 'After shaking stops, move to an open area and expect aftershocks.'], 'https://ndma.gov.in'],
  ['Flood', 'Flood safety', ['Move to higher ground immediately if advised.', 'Avoid walking or driving through floodwater.', 'Stay tuned to official alerts and follow evacuation instructions.'], 'https://ndma.gov.in'],
  ['Heart Attack', 'Recognizing a possible heart attack', ['Call 112 or the local ambulance immediately.', 'Keep the person calm and seated.', 'Follow a dispatcher’s instructions and do not delay emergency care.'], 'https://nhm.gov.in'],
  ['Cybercrime', 'Reporting online financial fraud', ['Call 1930 or report through cybercrime.gov.in.', 'Contact your bank promptly to freeze or dispute transactions.', 'Preserve screenshots and transaction details.'], 'https://cybercrime.gov.in']
];
async function seed() {
  await connectDB();
  await Promise.all([Category.deleteMany(), Emergency.deleteMany(), SafetyInstruction.deleteMany()]);
  await Category.insertMany(categories.map(([name, description, icon]) => ({ name, description, icon })));
  await Emergency.insertMany(emergencies.map(([serviceName, phoneNumber, category, description, source]) => ({
    serviceName, phoneNumber, category, description, country: 'India', source,
    verificationStatus: 'verified', verifiedAt: new Date(), isActive: true
  })));
  await SafetyInstruction.insertMany(safety.map(([emergencyType, title, instructions, source]) => ({ emergencyType, title, instructions, language: 'en', source })));
  console.log('Seed data loaded');
  process.exit(0);
}
seed().catch((error) => { console.error(error); process.exit(1); });
