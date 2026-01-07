const xrpl = require('xrpl');

async function testConnection() {
  try {
    const client = new xrpl.Client('wss://s.altnet.rippletest.net:51233'); // Testnet server
    await client.connect();
    console.log('Conectado a XRPL testnet!');
    await client.disconnect();
  } catch (error) {
    console.error('Error:', error);
  }
}

testConnection();