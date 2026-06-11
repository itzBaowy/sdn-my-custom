import express from 'express';
const indexRouter = express.Router()

indexRouter.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

export default indexRouter;