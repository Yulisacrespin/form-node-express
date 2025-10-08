const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { Persona } = require('../models');

// Validaciones
const validaciones = [
  body('dni')
    .isNumeric().withMessage('El DNI debe ser numérico')
    .isLength({ min: 7, max: 10 }).withMessage('El DNI debe tener entre 7 y 10 dígitos'),
  body('nombres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).withMessage('Los nombres solo deben contener letras')
    .isLength({ min: 2 }).withMessage('Los nombres deben tener al menos 2 caracteres'),
  body('apellidos')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).withMessage('Los apellidos solo deben contener letras')
    .isLength({ min: 2 }).withMessage('Los apellidos deben tener al menos 2 caracteres'),
  body('fechaNacimiento')
    .isDate().withMessage('Debe ser una fecha válida')
    .custom(value => {
      const fecha = new Date(value);
      const hoy = new Date();
      if (fecha >= hoy) {
        throw new Error('La fecha de nacimiento debe ser anterior a hoy');
      }
      return true;
    }),
  body('genero')
    .isIn(['M', 'F', 'O']).withMessage('El género debe ser M, F u O'),
  body('ciudad')
    .notEmpty().withMessage('La ciudad es obligatoria')
];

// Listar todas las personas
router.get('/', async (req, res) => {
  try {
    const personas = await Persona.findAll();
    res.render('index', { personas });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al obtener los datos');
  }
});

// Mostrar formulario de creación
router.get('/crear', (req, res) => {
  res.render('form', { persona: null, errors: [] });
});

// Crear nueva persona
router.post('/crear', validaciones, async (req, res) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.render('form', { 
      persona: req.body, 
      errors: errors.array() 
    });
  }

  try {
    await Persona.create(req.body);
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.render('form', { 
      persona: req.body, 
      errors: [{ msg: 'Error al crear el registro' }] 
    });
  }
});

// Mostrar formulario de edición
router.get('/editar/:id', async (req, res) => {
  try {
    const persona = await Persona.findByPk(req.params.id);
    if (!persona) {
      return res.redirect('/');
    }
    res.render('form', { persona, errors: [] });
  } catch (error) {
    console.error(error);
    res.redirect('/');
  }
});

// Actualizar persona
router.put('/editar/:id', validaciones, async (req, res) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.render('form', { 
      persona: { ...req.body, id: req.params.id }, 
      errors: errors.array() 
    });
  }

  try {
    await Persona.update(req.body, {
      where: { id: req.params.id }
    });
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.render('form', { 
      persona: { ...req.body, id: req.params.id }, 
      errors: [{ msg: 'Error al actualizar el registro' }] 
    });
  }
});

// Eliminar persona
router.delete('/eliminar/:id', async (req, res) => {
  try {
    await Persona.destroy({
      where: { id: req.params.id }
    });
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.redirect('/');
  }
});

module.exports = router;