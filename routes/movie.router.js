const router = require("express").Router();
const movie = require("../controllers/movie.controller");
//const auth = require("../middlewares/auth.middleware");
//const admin = require("../middlewares/admin.middleware");

router.post("/",  movie.createMovie);
router.get("/", movie.getAllMovies);
router.get("/:id", movie.movieDetails);
router.put("/:id",  movie.updateMovies);
router.delete("/:id",  movie.deleteMovies);

module.exports = router;
