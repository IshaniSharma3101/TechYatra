/**
 * @file ResponseFormatter.js
 * @description Output sanitization engine for TechYatra Phase 3 (`Intelligence & Personalization Layer`).
 * Enforces strict validation, strips extraneous markdown code blocks (` ```json ` fences), and guarantees
 * that structured API endpoints always return clean JavaScript objects without JSON parse errors.
 */

export const ResponseFormatter = {
  /**
   * Clean raw AI string output and parse valid JSON safely.
   * @param {string} rawResponse - Raw string returned by Gemini API
   * @param {Object|Array} fallbackObject - Safe fallback structure if JSON parsing fails
   * @returns {Object|Array} Clean parsed JSON object or fallback object
   */
  cleanAndParseJSON(rawResponse, fallbackObject = {}) {
    if (!rawResponse || typeof rawResponse !== 'string') {
      return fallbackObject;
    }

    try {
      // 1. Strip markdown code fences if present (e.g. ```json ... ```)
      let cleaned = rawResponse.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();

      // 2. Locate the outer-most JSON structure ({ ... } or [ ... ])
      const firstBrace = cleaned.indexOf('{');
      const firstBracket = cleaned.indexOf('[');
      let startIndex = -1;
      let endIndex = -1;

      if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
        startIndex = firstBrace;
        endIndex = cleaned.lastIndexOf('}') + 1;
      } else if (firstBracket !== -1) {
        startIndex = firstBracket;
        endIndex = cleaned.lastIndexOf(']') + 1;
      }

      if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
        cleaned = cleaned.slice(startIndex, endIndex);
      }

      // 3. Parse JSON safely
      const parsed = JSON.parse(cleaned);
      return parsed;
    } catch (error) {
      console.warn('ResponseFormatter JSON parse error, returning safe fallback object. Raw snippet:', rawResponse.slice(0, 80));
      return fallbackObject;
    }
  },

  /**
   * Format and enhance raw chat reply with structured metadata.
   * @param {string} rawReply - Raw text from Gemini chat response
   * @param {Object} studentContext - Context snapshot used to generate reply
   * @returns {Object} Structured chat response payload
   */
  formatChatReply(rawReply = '', studentContext = {}) {
    const cleanedText = typeof rawReply === 'string' ? rawReply.trim() : 'I am here to guide your placement journey!';

    return {
      replyText: cleanedText,
      personalizedFor: studentContext.fullName || 'Aspirant',
      targetRole: studentContext.targetRole || 'Software Engineer',
      focusArea: studentContext.weakness || 'DSA & Algorithms',
      timestamp: new Date().toISOString(),
    };
  },
};
