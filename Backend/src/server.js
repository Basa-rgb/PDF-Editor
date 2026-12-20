const app = require("./app");
const connectDB = require("./config/db");
const PORT = process.env.PORT || 5000;

// calling the database
connectDB();

// listening the server on port
app.listen(PORT, () => {
  console.log(`Server is Running on :${PORT}`);
});
