exports.handler = async function(event) {
  const API_KEY = "0a9a986986f008b914486dbb73bcc97d";
  const API_URL = `https://api.the-odds-api.com/v4/sports/upcoming/odds/?apiKey=${API_KEY}&regions=eu&markets=h2h&oddsFormat=decimal&dateFormat=iso`;

  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(API_URL);
    const data = await response.json();

    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};