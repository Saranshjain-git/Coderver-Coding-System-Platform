const axios = require("axios");

const JUDGE0_URL = "http://127.0.0.1:2358";

const getLanguageById = (lang) => {
  const language = {
    "c++": 54,
    "java": 62,
    "javascript": 63,
  };

  return language[lang.toLowerCase()];
};

const submitBatch = async (submissions) => {
  console.log("=================================");
  console.log("Judge0 URL:", JUDGE0_URL);
  console.log("Submitting to Judge0...");
  console.log("=================================");

  const options = {
    method: "POST",
    url: `${JUDGE0_URL}/submissions/batch`,
    params: {
      base64_encoded: "false",
    },
    headers: {
      "Content-Type": "application/json",
    },
    data: {
      submissions,
    },
    timeout: 10000,
  };

  try {
    const response = await axios.request(options);

    console.log("Judge0 POST Success");
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error("Judge0 Submit Error:");

    console.error("Code:", error.code);
    console.error("Message:", error.message);

    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);
    }

    throw error;
  }
};

const waiting = (timer) => {
  return new Promise((resolve) => {
    setTimeout(resolve, timer);
  });
};

const submitToken = async (resultToken) => {
  const options = {
    method: "GET",
    url: `${JUDGE0_URL}/submissions/batch`,
    params: {
      tokens: resultToken.join(","),
      base64_encoded: "false",
      fields: "*",
    },
    timeout: 10000,
  };

  const fetchData = async () => {
    try {
      const response = await axios.request(options);
      return response.data;
    } catch (error) {
      console.error("Judge0 Fetch Error:");

      console.error("Code:", error.code);
      console.error("Message:", error.message);

      if (error.response) {
        console.error("Status:", error.response.status);
        console.error("Data:", error.response.data);
      }

      throw error;
    }
  };

  while (true) {
    const result = await fetchData();
    console.log("Judge0 Response:");
  console.log(JSON.stringify(result, null, 2));


    const isResultObtained = result.submissions.every(
      (r) => r.status && r.status.id > 2
    );

    if (isResultObtained) {
      return result.submissions;
    }

    await waiting(1000);
  }
};

module.exports = {
  getLanguageById,
  submitBatch,
  submitToken,
};