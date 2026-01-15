const axios = require('axios');
require('dotenv').config();

async function testApiKey() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  console.log('API Key check:');
  console.log('Length:', apiKey ? apiKey.length : 0);
  console.log('First 10 chars:', apiKey ? apiKey.substring(0, 10) + '...' : 'MISSING');
  console.log('');
  
  // Test 1: List models using REST API
  console.log('Test 1: Listing available models via REST API...\n');
  try {
    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    
    console.log('✅ API Key is valid!');
    console.log('\nAvailable models:');
    response.data.models.forEach(model => {
      console.log(`- ${model.name}`);
      console.log(`  Display Name: ${model.displayName}`);
      console.log(`  Supported Methods: ${model.supportedGenerationMethods.join(', ')}`);
      console.log('');
    });
    
    // Find first model that supports generateContent
    const contentModel = response.data.models.find(m => 
      m.supportedGenerationMethods.includes('generateContent')
    );
    
    if (contentModel) {
      console.log(`\n✅ Recommended model: ${contentModel.name}`);
      
      // Test 2: Try generating content
      console.log('\nTest 2: Testing content generation...\n');
      const modelName = contentModel.name.replace('models/', '');
      
      const genResponse = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          contents: [{
            parts: [{
              text: "Say hello in one word"
            }]
          }]
        },
        {
          headers: { 'Content-Type': 'application/json' }
        }
      );
      
      const text = genResponse.data.candidates[0].content.parts[0].text;
      console.log(`✅ Content generation works!`);
      console.log(`Response: ${text}`);
      console.log(`\n🎉 Use this model name in your code: "${modelName}"`);
    }
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    
    if (error.response?.status === 400) {
      console.log('\n⚠️  API key might be invalid or not activated.');
      console.log('Steps to fix:');
      console.log('1. Go to https://aistudio.google.com/app/apikey');
      console.log('2. Create a new API key or verify existing one');
      console.log('3. Make sure the API key is enabled for Gemini API');
      console.log('4. Update your .env file with the correct key');
    }
  }
}

testApiKey();
