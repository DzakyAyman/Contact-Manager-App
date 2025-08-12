const express = require("express");
const router = express.Router();
const {
  getContact,
  detailContact,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const validateToken = require("../middlewares/validateToken");

router.use(validateToken);
router.route("/").get(getContact).post(createContact);
router
  .route("/:id")
  .get(detailContact)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;
