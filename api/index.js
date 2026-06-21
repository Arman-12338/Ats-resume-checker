const express = require('express');
const multer = require('multer');
const cors = require('cors');
const pdfParse = require('pdf-parse');
const { analyzeResume } = require('./utils/scoring');

const app = express();

// Standard middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup multer in-memory storage (restricted write filesystem in serverless environments)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF resumes are accepted.'));
    }
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Resume analysis endpoint
app.post('/api/analyze', upload.single('resume'), async (req, res) => {
  try {
    const jobDescription = req.body.jobDescription;
    const file = req.file;

    // Validation
    if (!file) {
      return res.status(400).json({ error: 'Please upload a resume PDF file.' });
    }
    if (!jobDescription || jobDescription.trim().length === 0) {
      return res.status(400).json({ error: 'Please enter a job description to compare against.' });
    }

    // Extract text from PDF buffer
    let pdfData;
    try {
      pdfData = await pdfParse(file.buffer);
    } catch (parseErr) {
      console.error('Error parsing PDF:', parseErr);
      return res.status(422).json({ error: 'Failed to extract text from the PDF file. Make sure it is not password protected or corrupted.' });
    }

    const resumeText = pdfData.text;
    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(422).json({ error: 'No text content could be extracted from this PDF. Please ensure it contains readable text (not just scanned images).' });
    }

    // Run scoring engine
    const analysis = analyzeResume(resumeText, jobDescription);

    // Return detailed report
    res.json({
      success: true,
      filename: file.originalname,
      characterCount: resumeText.length,
      wordCount: resumeText.split(/\s+/).filter(Boolean).length,
      analysis: analysis
    });

  } catch (error) {
    console.error('Analysis endpoint error:', error);
    res.status(500).json({ error: error.message || 'An unexpected error occurred during analysis.' });
  }
});

// Global error handler (handles multer errors and unhandled exceptions)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File size limit exceeded. Maximum file size is 5MB.' });
    }
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  res.status(500).json({ error: err.message || 'Server internal error.' });
});

// Start listening if run directly in Node (e.g. for local dev)
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`[Express] Server active on http://localhost:${PORT}`);
  });
}

module.exports = app;
