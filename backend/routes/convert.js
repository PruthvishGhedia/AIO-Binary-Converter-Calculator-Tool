const express = require('express');
const router = express.Router();

// Binary to Decimal Converter
router.post('/binary-to-decimal', (req, res) => {
  try {
    const { binary } = req.body;

    // Validation
    if (!binary) {
      return res.status(400).json({ 
        success: false, 
        error: 'Binary number is required' 
      });
    }

    // Check if input contains only 0s and 1s
    if (!/^[01]+$/.test(binary)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid binary number. Only 0s and 1s are allowed.' 
      });
    }

    // Convert binary to decimal
    const decimal = parseInt(binary, 2);

    res.json({
      success: true,
      input: binary,
      output: decimal,
      message: `Binary ${binary} = Decimal ${decimal}`
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

module.exports = router;
