const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  matiere: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  contenu: {
    type: String,
    required: true,
    minlength: 10
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, {
  timestamps: true
});

// Index sur matiere pour accélérer les tris
noteSchema.index({ matiere: 1 });

module.exports = mongoose.model("Note", noteSchema);
