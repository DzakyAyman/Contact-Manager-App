const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
// @desc Get contact
//* @route GET /api/contact
// @access private
const getContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({ userId: req.user.id });
  res.status(200).json(contacts);
});

// @desc Get contact
//* @route GET /api/contact/:id
// @access private
const detailContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.findById(req.params.id);
  if (!contacts) {
    res.status(400);
    throw new Error("Contact not found");
  }
  res.status(200).json(contacts);
});

// @desc Create contact
//* @route POST /api/contact
// @access private
const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All field must be filled");
  }
  const contacts = await Contact.create({
    name,
    email,
    phone,
    userId: req.user.id,
  });
  res.status(200).json(contacts);
});

// @desc Update contact
//* @route PUT /api/contact/:id
// @access private
const updateContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.findById(req.params.id);
  if (!contacts) {
    res.status(400);
    throw new Error("Contact not found");
  }

  if (contacts.userId.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You dont have a permission");
  }

  const updatedContacts = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.status(200).json(updatedContacts);
});

// @desc Delete contact
//* @route DELETE /api/contact/:id
// @access private
const deleteContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.findById(req.params.id);
  if (!contacts) {
    res.status(400);
    throw new Error("Contact not found");
  }

  if (contacts.userId.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You dont have a permission");
  }

  await Contact.deleteOne({ _id: req.params.id });
  res.status(200).json({ message: `Delete Contacts for ${req.params.id}` });
});

module.exports = {
  getContact,
  detailContact,
  createContact,
  updateContact,
  deleteContact,
};
