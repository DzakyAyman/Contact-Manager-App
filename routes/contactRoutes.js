const express = require("express");
const router = express.Router();
const {
  getContact,
  detailContact,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");

router.route("/").get(getContact).post(createContact);

router
  .route("/:id")
  .get(detailContact)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;
