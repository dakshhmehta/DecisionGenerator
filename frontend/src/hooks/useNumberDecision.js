import { useState } from 'react';

/**
 * Custom hook for Number Decision Algorithm
 * 
 * Algorithm Logic:
 * 1. Takes an integer N (1 to 10^8)
 * 2. Calculates remainder: N mod 12
 * 3. Maps remainder to decision:
 *    - [1,3,7,9] → "Maybe" (Yellow)
 *    - [4,5,8,10] → "Big NO" (Red)
 *    - [0,2,6,11] → "Do It" (Green)
 * 
 * Mathematical Reasoning:
 * - Modulo 12 creates 12 possible remainders (0-11)
 * - Odd remainders (1,3,7,9) represent uncertain zone
 * - Mid-range values (4,5,8,10) represent avoid zone
 * - Even + boundary values (0,2,6,11) represent safe zone
 */
export const useNumberDecision = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Decision mapping based on remainder
  const decisionMap = {
    1: { text: 'Maybe', color: 'yellow' },
    3: { text: 'Maybe', color: 'yellow' },
    7: { text: 'Maybe', color: 'yellow' },
    9: { text: 'Maybe', color: 'yellow' },
    4: { text: 'Big NO', color: 'red' },
    5: { text: 'Big NO', color: 'red' },
    8: { text: 'Big NO', color: 'red' },
    10: { text: 'Big NO', color: 'red' },
    0: { text: 'Do It', color: 'green' },
    2: { text: 'Do It', color: 'green' },
    6: { text: 'Do It', color: 'green' },
    11: { text: 'Do It', color: 'green' },
  };

  /**
   * Validates input against strict rules:
   * - Must be a valid integer (no decimals)
   * - Must be between 1 and 10^8 (100,000,000)
   * - Must not be empty or non-numeric
   */
  const validateInput = (value) => {
    // Check if empty
    if (!value || value.trim() === '') {
      return 'Please enter a number';
    }

    // Check if it's a valid number
    if (isNaN(value)) {
      return 'Please enter a valid number';
    }

    // Check for decimal points
    if (value.includes('.')) {
      return 'Only integers are allowed (no decimals)';
    }

    const num = parseInt(value, 10);

    // Check if negative
    if (num < 0) {
      return 'Negative numbers are not allowed';
    }

    // Check range: 1 to 10^8
    if (num < 1) {
      return 'Number must be at least 1';
    }

    if (num > 100000000) {
      return 'Number must not exceed 100,000,000';
    }

    return null; // Valid input
  };

  /**
   * Core algorithm function:
   * 1. Validates input
   * 2. Calculates N mod 12
   * 3. Maps remainder to decision
   */
  const calculateDecision = () => {
    // Reset previous states
    setError('');
    setResult(null);

    // Validate input
    const validationError = validateInput(input);
    if (validationError) {
      setError(validationError);
      return;
    }

    // Parse input to integer
    const number = parseInt(input, 10);

    // Calculate remainder (N mod 12)
    const remainder = number % 12;

    // Map remainder to decision
    const decision = decisionMap[remainder];

    // Set result with additional info
    setResult({
      number: number,
      remainder: remainder,
      decision: decision.text,
      color: decision.color,
    });
  };

  /**
   * Resets all states to initial values
   */
  const reset = () => {
    setInput('');
    setResult(null);
    setError('');
  };

  return {
    input,
    setInput,
    result,
    error,
    calculateDecision,
    reset,
  };
};
