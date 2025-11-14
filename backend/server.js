const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { createObjectCsvWriter } = require("csv-writer");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());

const usersJsonPath =
  "C:/Users/jhenk/OneDrive/Desktop/SideQuest/hearing-dashboard/public/users.json";

const testResultsCsvPath =
  "C:/Users/jhenk/OneDrive/Desktop/SideQuest/hearing-dashboard/public/test_results.csv";

const photosFolder =
  "C:/Users/jhenk/OneDrive/Desktop/SideQuest/hearing-dashboard/public/photos";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, photosFolder);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const username = req.body.username;
    cb(null, `${username}${ext}`);
  },
});

const upload = multer({ storage });

app.post(
  "/upload-photo",
  upload.fields([{ name: "photo" }, { name: "username" }]),
  (req, res) => {
    const ext = path.extname(req.files.photo[0].originalname);
    const username = req.body.username;
    const photoPath = `/photos/${username}${ext}`;

    res.json({
      message: "Photo uploaded successfully",
      filePath: photoPath,
    });
  }
);

app.use(express.json());

app.post("/add-user-info", (req, res) => {
  const { name, age, photo } = req.body;

  const users = JSON.parse(fs.readFileSync(usersJsonPath));
  users[name] = { age, photo };
  fs.writeFileSync(usersJsonPath, JSON.stringify(users, null, 2));

  res.json({ message: "User info saved!" });
});

app.post("/add-test-data", (req, res) => {
  const { rows } = req.body;

  const csvWriter = createObjectCsvWriter({
    path: testResultsCsvPath,
    header: [
      { id: "Username", title: "Username" },
      { id: "Date_Time", title: "Date_Time" },
      { id: "Ear", title: "Ear" },
      { id: "Frequency_Hz", title: "Frequency_Hz" },
      { id: "Threshold_dBHL", title: "Threshold_dBHL" },
      { id: "Response", title: "Response" },
      { id: "Duration_ms", title: "Duration_ms" },
      { id: "Step_Size_DB", title: "Step_Size_DB" },
    ],
    append: true,
  });

  csvWriter
    .writeRecords(rows)
    .then(() => res.json({ message: "Test data appended!" }))
    .catch((err) => res.status(500).json({ error: err }));
});

app.listen(5000, () =>
  console.log("Backend running on http://localhost:5000")
);
