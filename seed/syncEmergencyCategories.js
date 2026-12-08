require('dotenv').config();
const connectDB = require('../config/db');
const Category = require('../models/Category');
const Emergency = require('../models/Emergency');
const categories = require('../../shared/emergencyCategories.json');

async function syncCategories() {
  await connectDB();
  for (const category of categories) {
    await Category.updateOne(
      { name: category.name.en },
      {
        $set: {
          categoryId: category.id,
          nameTamil: category.name.ta,
          description: category.description.en,
          descriptionTamil: category.description.ta,
          icon: category.icon,
          subcategories: category.subcategories.map((subcategory) => ({
            id: subcategory.id,
            name: subcategory.name.en,
            nameTamil: subcategory.name.ta
          })),
          isActive: true
        }
      },
      { upsert: true, runValidators: true }
    );
  }

  await Category.updateMany(
    { name: { $in: ['Transportation', 'Other Emergencies'] }, categoryId: { $nin: categories.map((category) => category.id) } },
    { $set: { isActive: false } }
  );
  await Promise.all([
    Emergency.updateOne(
      { serviceName: 'Transport Emergency Assistance', phoneNumber: '112' },
      { $set: { category: 'Transportation Emergencies' } }
    ),
    Emergency.updateOne(
      { serviceName: 'LPG Gas Leakage Helpline', phoneNumber: '1906' },
      { $set: { category: 'Electricity and Utility Emergencies' } }
    ),
    Emergency.updateOne(
      { serviceName: 'Senior Citizens Helpline', phoneNumber: '14567' },
      { $set: { category: 'Senior Citizen Emergencies' } }
    )
  ]);
  console.log(`Synchronized ${categories.length} emergency categories.`);
  await require('mongoose').disconnect();
}

syncCategories().catch(async (error) => {
  console.error(error);
  await require('mongoose').disconnect();
  process.exitCode = 1;
});
