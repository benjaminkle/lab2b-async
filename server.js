const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

// setTimeout simulating API call returning id&name
function fakeApiCallback(cb) {
  setTimeout(() => {
    const data = { id: 1, name: "Khoa Le" };
    cb(null, data);
  }, 1000);
}

// Wrap the same logic in a Promise
function fakeApiPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Khoa Le" });
    }, 1000);
  });
}

// simulateDelay(ms) returns a Promise that resolves after ms
function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Endpoints with error handling
// /callback
app.get("/callback", (req, res) => {
  try {
    fakeApiCallback((err, data) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(data);
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// /promise
app.get("/promise", (req, res) => {
  fakeApiPromise()
    .then((data) => res.json(data))
    .catch((e) => res.status(500).json({ error: e.message }));
});

// /async rewritten using async/await
app.get("/async", async (req, res) => {
  try {
    const data = await fakeApiPromise();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// /file fs.promises read a file asynchronously
app.get("/file", async (req, res) => {
  try {
    const content = await fs.readFile("sample.txt", "utf8");
    res.json({ file: "sample.txt", content });
  } catch (e) {
    res.status(500).json({ error: "File cannot be read" });
  }
});

// /chain multiple steps and print messages
app.get("/chain", async (req, res) => {
  try {
    const steps = [];

    await simulateDelay(300);
    steps.push("Login complete");

    await simulateDelay(300);
    steps.push("Fetched user data");

    await simulateDelay(300);
    steps.push("Rendered UI");

    res.json({ steps });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
