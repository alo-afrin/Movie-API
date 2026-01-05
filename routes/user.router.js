const router = require("express").Router();
const userController = require("../controllers/user.controller");
const auth = require("../middlewares/auth.middleware");
const admin = require("../middlewares/admin.middleware");

// ===== User self routes =====
router.get("/profile", auth, userController.getProfile);
router.put("/profile", auth, userController.updateProfile);
router.delete("/profile", auth,  userController.deleteProfile);

// ===== Admin routes =====
router.get("/", auth, admin, userController.getAllUser);
router.get("/:id", auth, admin, userController.getSingleUser);
router.put("/:id", auth,admin, userController.updateProfile);
router.delete("/:id", auth, admin, userController.deleteUser);

module.exports = router;
