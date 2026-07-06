const axios = require("axios");

const addUserToSheet = async (username, email) => {
  try {
    console.log("Sending to Google Sheets...");

    const response = await axios.post(
      process.env.GOOGLE_SCRIPT_URL,
      {
        username,
        email,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Google Sheets Response:", response.data);
  } catch (error) {
    console.log(
      "Google Sheets Error:",
      error.response?.data || error.message
    );
  }
};

module.exports = addUserToSheet;