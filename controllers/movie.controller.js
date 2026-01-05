const Movie = require("../models/movie.model");

// CREATE movie (POST)
exports.createMovie = async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all movies
exports.getAllMovies = async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
};

// GET single movie
exports.movieDetails = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  res.json(movie);
};

// UPDATE movie
exports.updateMovies = async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(movie);
};

// DELETE movie
exports.deleteMovies = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: "Movie Deleted" });
};
