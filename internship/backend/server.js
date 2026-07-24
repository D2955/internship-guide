const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = "./backend/data.json";

app.get("/records", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

app.post("/records", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));

  const newRecord = {
    id: Date.now(),
    date: req.body.date,
    location: req.body.location,
    wasteType: req.body.wasteType,
    weight: Number(req.body.weight)
  };

  data.push(newRecord);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.json({ message: "Record added successfully" });
});

app.delete("/records/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(filePath));
  data = data.filter(record => record.id != req.params.id);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "Record deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.use(express.json());
app.use(cors());
app.post("/records", (req, res) => {

    const data = JSON.parse(fs.readFileSync(filePath));

    const record = {

        id: Date.now(),

        date: req.body.date,

        location: req.body.location,

        wasteType: req.body.wasteType,

        weight: Number(req.body.weight)

    };

    data.push(record);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.json({
        message: "Record Added Successfully"
    });

});