const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    console.log('Testing Gemini API connection...');
    console.log('API Key:', process.env.GEMINI_API_KEY ? 'Present' : 'Missing');
    
    // Test with different model names
    const modelNames = [
      'gemini-pro',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'models/gemini-pro',
      'models/gemini-1.5-flash'
    ];
    
    console.log('\nTrying different model names...\n');
    
    for (const modelName of modelNames) {
      try {
        console.log(`Testing: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Say 'Hello' in one word");
        const response = await result.response;
        const text = response.text();
        console.log(`✅ SUCCESS: ${modelName} - Response: ${text}\n`);
        break; // If successful, stop testing
      } catch (error) {
        console.log(`❌ FAILED: ${modelName}`);
        console.log(`   Error: ${error.message}\n`);
      }
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

listModels();
