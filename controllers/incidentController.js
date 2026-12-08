const EmergencyIncident = require('../models/EmergencyIncident');
const Emergency = require('../models/Emergency');
const categories = require('../../shared/emergencyCategories.json');

function isNonEmptyText(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

function departmentMatchesCategory(department, category) {
  if (department.phoneNumber === '112') return true;
  if (department.category === category.name.en) return true;
  if (category.id === 'transportation-emergencies' && department.category === 'Transportation') return true;
  if (category.id === 'electricity-utilities' && /lpg|gas leak/i.test(department.serviceName)) return true;
  if (category.id === 'senior-citizen' && /senior/i.test(department.serviceName)) return true;
  return false;
}

exports.create = async (req, res, next) => {
  try {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
    const { categoryId, emergencyType, subcategoryId, subcategory, severity, department, phoneNumber, state, district, latitude, longitude, mapLink, message } = body;
    const category = categories.find((item) => item.id === categoryId);
    const selectedSubcategory = category?.subcategories.find((item) => item.id === subcategoryId);
    if (!category
      || !selectedSubcategory
      || emergencyType !== category.name.en
      || subcategory !== selectedSubcategory.name.en
      || !['Critical', 'High', 'Medium', 'Low'].includes(severity)
      || (state !== undefined && (typeof state !== 'string' || state.length > 120))
      || (district !== undefined && (typeof district !== 'string' || district.length > 120))
      || !isNonEmptyText(emergencyType, 120)
      || !isNonEmptyText(subcategory, 120)
      || !isNonEmptyText(department, 120)
      || typeof phoneNumber !== 'string'
      || !/^\+?[0-9][0-9\s()-]{2,19}$/.test(phoneNumber.trim())
      || typeof latitude !== 'number'
      || !Number.isFinite(latitude) || latitude < -90 || latitude > 90
      || typeof longitude !== 'number'
      || !Number.isFinite(longitude) || longitude < -180 || longitude > 180
      || typeof mapLink !== 'string'
      || mapLink !== `https://www.google.com/maps?q=${latitude},${longitude}`
      || !isNonEmptyText(message, 1000)) {
      return res.status(400).json({ message: 'Invalid emergency incident details.' });
    }

    const departmentQuery = {
      serviceName: department.trim(),
      phoneNumber: phoneNumber.trim(),
      verificationStatus: 'verified',
      isActive: true
    };
    if (state?.trim()) departmentQuery.state = state.trim();
    if (district?.trim()) departmentQuery.district = district.trim();
    const verifiedDepartment = await Emergency.findOne(departmentQuery).lean();
    if (!verifiedDepartment || !departmentMatchesCategory(verifiedDepartment, category)) {
      return res.status(400).json({ message: 'Select a verified department listed for this emergency category.' });
    }

    const incident = await EmergencyIncident.create({
      categoryId,
      emergencyType: emergencyType.trim(),
      subcategoryId,
      subcategory: subcategory.trim(),
      severity,
      department: department.trim(),
      phoneNumber: phoneNumber.trim(),
      state: verifiedDepartment.state || '',
      district: verifiedDepartment.district || '',
      latitude,
      longitude,
      mapLink,
      message: message.trim()
    });
    res.status(201).json({
      incidentId: incident.incidentId,
      status: incident.status,
      createdAt: incident.createdAt
    });
  } catch (error) {
    next(error);
  }
};

exports.list = async (req, res, next) => {
  try {
    const incidents = await EmergencyIncident.find().sort({ createdAt: -1 }).lean();
    res.json(incidents);
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const allowedStatuses = ['Pending', 'In Progress', 'Resolved'];
    const status = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body.status : null;
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Status must be Pending, In Progress, or Resolved.' });
    }
    const incident = await EmergencyIncident.findOneAndUpdate(
      { incidentId: req.params.incidentId },
      { status },
      { new: true, runValidators: true }
    );
    if (!incident) return res.status(404).json({ message: 'Incident not found.' });
    res.json(incident);
  } catch (error) {
    next(error);
  }
};
