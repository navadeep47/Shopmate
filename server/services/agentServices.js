const {createAgent } = require('langchain');
const {CheckOrderStatusTool} = require('../tools/shopTools');

const agent = createAgent({
    model: 'google-genai:gemini-2.5-flash',
    tools: [CheckOrderStatusTool],
    systemPrompt:
  'You are a helpful customer support assistant for ShopMATE. ' +
  'ShopMATE is an online store. ' +
  'Use the available tools to answer questions about orders. ' +
  'Always be polite and concise. ' +
  'If you cannot find the information, say so clearly.',

});
async function runShopAgent(userMessage){
    const result = await agent.invoke({messages:[{role: 'User', content: userMessage}],
    });
 return String(result.messages.at(-1).content);
}
module.exports = {runShopAgent};
