const Application = require('../models/Application');

exports.submitApplication = async (req, res) => {
  try {
    const { fullName, email, phone, code } = req.body;
    if (!req.file) {
      return res.status(400).json({ error: 'CV file is required' });
    }

    const application = new Application({
      fullName,
      email,
      phone,
      code,
      cvFile: req.file.path
    });

    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const { code } = req.query;
    let query = {};
    if (code) {
      query.code = code;
    }
    const applications = await Application.find(query).sort({ submittedAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
