const express = require('express');
const router = express.Router();

// Helper function to validate binary input
function isValidBinary(binary) {
  return /^[01]+$/.test(binary);
}

// Binary Addition
router.post('/addition', (req, res) => {
  try {
    const { binary1, binary2 } = req.body;

    // Validation
    if (!binary1 || !binary2) {
      return res.status(400).json({ 
        success: false, 
        error: 'Both binary numbers are required' 
      });
    }

    if (!isValidBinary(binary1) || !isValidBinary(binary2)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid binary number. Only 0s and 1s are allowed.' 
      });
    }

    // Convert to decimal, add, then convert back to binary
    const dec1 = parseInt(binary1, 2);
    const dec2 = parseInt(binary2, 2);
    const sum = dec1 + dec2;
    const resultBinary = sum.toString(2);

    // Generate step-by-step explanation
    const steps = [
      `Step 1: Convert binary to decimal`,
      `  ${binary1} (binary) = ${dec1} (decimal)`,
      `  ${binary2} (binary) = ${dec2} (decimal)`,
      `Step 2: Add the decimal numbers`,
      `  ${dec1} + ${dec2} = ${sum}`,
      `Step 3: Convert result back to binary`,
      `  ${sum} (decimal) = ${resultBinary} (binary)`
    ];

    res.json({
      success: true,
      input1: binary1,
      input2: binary2,
      result: resultBinary,
      decimal: sum,
      steps: steps.join('\n'),
      message: `${binary1} + ${binary2} = ${resultBinary}`
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

// Binary Subtraction
router.post('/subtraction', (req, res) => {
  try {
    const { binary1, binary2 } = req.body;

    // Validation
    if (!binary1 || !binary2) {
      return res.status(400).json({ 
        success: false, 
        error: 'Both binary numbers are required' 
      });
    }

    if (!isValidBinary(binary1) || !isValidBinary(binary2)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid binary number. Only 0s and 1s are allowed.' 
      });
    }

    // Convert to decimal, subtract, then convert back to binary
    const dec1 = parseInt(binary1, 2);
    const dec2 = parseInt(binary2, 2);
    
    // Check for negative result (unsigned only)
    if (dec1 < dec2) {
      return res.status(400).json({ 
        success: false, 
        error: 'Result would be negative. First number must be greater than or equal to second number (unsigned only).' 
      });
    }

    const difference = dec1 - dec2;
    const resultBinary = difference.toString(2);

    // Generate step-by-step explanation
    const steps = [
      `Step 1: Convert binary to decimal`,
      `  ${binary1} (binary) = ${dec1} (decimal)`,
      `  ${binary2} (binary) = ${dec2} (decimal)`,
      `Step 2: Subtract the decimal numbers`,
      `  ${dec1} - ${dec2} = ${difference}`,
      `Step 3: Convert result back to binary`,
      `  ${difference} (decimal) = ${resultBinary} (binary)`
    ];

    res.json({
      success: true,
      input1: binary1,
      input2: binary2,
      result: resultBinary,
      decimal: difference,
      steps: steps.join('\n'),
      message: `${binary1} - ${binary2} = ${resultBinary}`
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

module.exports = router;
