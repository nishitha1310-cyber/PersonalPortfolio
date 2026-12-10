const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
} = require("../controllers/contactController");

// POST - Create Contact Message
router.post("/", createContact);

// GET - Get All Contact Messages
router.get("/", getContacts);

module.exports = router;