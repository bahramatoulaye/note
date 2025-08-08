const Note = require("../models/note.model");

// Obtenir toutes les notes avec pagination et tri
exports.getAllNotes = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // page 1 par défaut
    const limit = parseInt(req.query.limit) || 5; // 5 éléments par défaut
    const skip = (page - 1) * limit;

    let sort = {};
    const sortBy = req.query.sortBy;

    if (sortBy === "matiere") sort.matiere = 1;           // A → Z
    else if (sortBy === "date") sort.createdAt = -1;      // plus récentes d'abord
    else sort.createdAt = -1;                             // tri par défaut

    const total = await Note.countDocuments();            // total des notes
    const notes = await Note.find()
      .sort(sort)
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: notes
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des notes." });
  }
};
