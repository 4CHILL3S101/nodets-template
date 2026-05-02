import "dotenv/config";
import app from './app.js';

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Congratulations! the server is now live on http://localhost:${PORT}. Structured and Maintained by mrt_dev`);
});