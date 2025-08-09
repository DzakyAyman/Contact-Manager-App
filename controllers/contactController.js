// @desc Get contact
// @route GET /api/contact
// @access public
const getContact = (req, res) => {
  res.status(200).json({ message: "Get all contacts" });
};

// @desc Get contact
// @route GET /api/contact/:id
// @access public
const detailContact = (req, res) => {
  res.status(201).json({ message: `Get contacts for  ${req.params.id}` });
};

// @desc Create contact
// @route POST /api/contact
// @access public
const createContact = (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(404);
    throw new Error("All field must be filled");
  }
  res.status(201).json({ message: "Create Contact" });
};

// @desc Update contact
// @route PUT /api/contact/:id
// @access public
const updateContact = (req, res) => {
  res.status(201).json({ message: `Update Contact for ${req.params.id}` });
};

// @desc Delete contact
// @route DELETE /api/contact/:id
// @access public
const deleteContact = (req, res) => {
  res.status(201).json({ message: `Delete Contacts for ${req.params.id}` });
};

module.exports = {
  getContact,
  detailContact,
  createContact,
  updateContact,
  deleteContact,
};
