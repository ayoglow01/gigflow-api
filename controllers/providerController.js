
const Provider = require("../models/Provider");


//for the provider
const createProvider = async (req, res, next) => {
  try {

    // to check if email already exists
    const existingProvider = await Provider.findOne({
      email: req.body.email,
    });

    if (existingProvider) {
      return res.status(409).json({
        message: "Profile already exists with this email.",
      });
    }

   
    const provider = await Provider.create(req.body);

    res.status(201).json(provider);

  } catch (error) {
    next(error);
  }
};



// To get all the providers
const getProviders = async (req, res, next) => {
  try {

    let filter = {};

    // search by skill
    if (req.query.skill) {
      filter.skillCategory = req.query.skill;
    }

    const providers = await Provider.find(filter);

    res.status(200).json(providers);

  } catch (error) {
    next(error);
  }
};



// for a single provider
const getProvider = async (req, res, next) => {
  try {

    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.status(200).json(provider);

  } catch (error) {
    next(error);
  }
};



// for update
const updateProvider = async (req, res, next) => {
  try {

    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.status(200).json(provider);

  } catch (error) {
    next(error);
  }
};



// for verification
const verifyProvider = async (req, res, next) => {
  try {

    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { isVerified: true },
      { new: true }
    );

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.status(200).json({
      message: "Provider verified successfully",
      provider,
    });

  } catch (error) {
    next(error);
  }
};



// to delete
const deleteProvider = async (req, res, next) => {
  try {

    const provider = await Provider.findByIdAndDelete(req.params.id);

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.status(200).json({
      message: "Provider deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProvider,
  getProviders,
  getProvider,
  updateProvider,
  verifyProvider,
  deleteProvider,
};