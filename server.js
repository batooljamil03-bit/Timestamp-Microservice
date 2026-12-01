import express from "express";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.static("public"));

function getTimestamp(req, res) {
  const input = req.params.date;

  let date;

  if (input === undefined || input === "") {
    date = new Date();
  } else if (/^-?\d+$/.test(input)) {
    date = new Date(Number(input));
  } else {
    date = new Date(input);
  }

  if (Number.isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  return res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
}

app.get("/api", getTimestamp);
app.get("/api/:date", getTimestamp);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
