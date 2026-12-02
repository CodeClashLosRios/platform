import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import expressLayouts from "express-ejs-layouts";
import home from "./routes/home.js";
import rules from "./routes/rules.js";
import scoreboard from "./routes/scoreboard.js";
import accounts from "./routes/accounts.js";
import submissions from "./routes/submissions.js";

const app = express();
const listener = app.listen(process.env.PORT, () => {
  console.log(`App running on port ${process.env.PORT}`);
});

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json({ limit: "10kb" }));
app.set("view engine", "ejs");
app.set('views', './views');
app.use(expressLayouts);

app.use("/home/", home);
app.use("/rules/", rules);
app.use("/scoreboard/", scoreboard);
app.use("/api/v1/accounts/", accounts);
app.use("/api/v1/submissions/", submissions);

export default app;
