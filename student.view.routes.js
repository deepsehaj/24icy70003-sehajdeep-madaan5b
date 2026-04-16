import express from 'express';
import Student from '../models/student.model.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    const [students, total] = await Promise.all([
      Student.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Student.countDocuments(),
    ]);
    res.render('students/index', {
      students,
      pagination: {
        page,
        totalPages: Math.ceil(total / limit),
        total,
      },
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get('/new', (req, res) => {
  res.render('students/edit', { student: null, isEdit: false });
});

router.get('/:id/edit', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.redirect('/view/students');
    }
    res.render('students/edit', { student, isEdit: true });
  } catch (error) {
    res.redirect('/view/students');
  }
});

router.post('/', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.redirect('/view/students');
  } catch (error) {
    const message = error.code === 11000 ? 'Roll number already exists' : error.message;
    res.render('students/edit', { student: req.body, isEdit: false, error: message });
  }
});

router.post('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) return res.redirect('/view/students');
    res.redirect('/view/students');
  } catch (error) {
    const message = error.code === 11000 ? 'Roll number already exists' : error.message;
    res.render('students/edit', {
      student: { _id: req.params.id, ...req.body },
      isEdit: true,
      error: message,
    });
  }
});

router.post('/:id/delete', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
  } catch (err) {
    // ignore
  }
  res.redirect('/view/students');
});

export default router;
