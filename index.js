import express from 'express';
import rootRouter from './src/routers/root.router.js';
import { appErorr } from './src/common/helpers/handle-error.helper.js';
import { connect } from './connect.js';
import dotenv from 'dotenv';
import logger from 'morgan';
import path from 'path';
import { NotFoundException } from './src/common/helpers/exception.helper.js';
import indexRouter from './src/routers/index.js';
dotenv.config();

const app = express();  
const connectDB = async () => {
  await connect();
};

connectDB();
// view engine setup
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(import.meta.dirname, "public")));
const PORT = process.env.PORT || 3000;
app.use(logger('dev'));
app.use(express.json());

app.use(express.urlencoded({ extended: false }));
app.use('/', indexRouter);
app.use('/api', rootRouter);
app.use((req, res, next) => {
    throw new NotFoundException();
});

app.use(appErorr);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
