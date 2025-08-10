const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
// @desc Get contact
// @route GET /api/contact
// @access public
const getContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();
  res.status(200).json(contacts);
});

// @desc Get contact
// @route GET /api/contact/:id
// @access public
const detailContact = asyncHandler(async (req, res) => {
  res.status(201).json({ message: `Get contacts for  ${req.params.id}` });
});

// @desc Create contact
// @route POST /api/contact
// @access public
const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(404);
    throw new Error("All field must be filled");
  }
  const contact = await Contact.create({
    name,
    email,
    phone,
  });
  res.status(201).json(contact);
});

// @desc Update contact
// @route PUT /api/contact/:id
// @access public
const updateContact = asyncHandler(async (req, res) => {
  res.status(201).json({ message: `Update Contact for ${req.params.id}` });
});

// @desc Delete contact
// @route DELETE /api/contact/:id
// @access public
const deleteContact = asyncHandler(async (req, res) => {
  res.status(201).json({ message: `Delete Contacts for ${req.params.id}` });
});

module.exports = {
  getContact,
  detailContact,
  createContact,
  updateContact,
  deleteContact,
};
