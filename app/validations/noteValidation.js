const Joi = require("joi");

const noteCoursSchema = Joi.object({
  titre: Joi.string().min(3).trim().required().messages({
    "string.empty": "Le titre est requis",
    "string.min": "Le titre doit avoir au moins 3 caractères"
  }),
  contenu: Joi.string().min(10).trim().required().messages({
    "string.empty": "Le contenu est requis",
    "string.min": "Le contenu doit avoir au moins 10 caractères"
  }),
  matiere: Joi.string().trim().required().messages({
    "string.empty": "La matière est requise"
  })
});

module.exports = { noteCoursSchema };
