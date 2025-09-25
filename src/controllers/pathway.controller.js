const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { pathwayService } = require('../services');

const createPathway = catchAsync(async (req, res) => {
  const pathway = await pathwayService.createPathway(req.body);
  res.status(httpStatus.CREATED).send(pathway);
});

const getPathways = catchAsync(async (req, res) => {
  const filter = pick(req.query, ['title', 'author', 'user_id', 'tags']);
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const result = await pathwayService.queryPathways(filter, options);
  res.send(result);
});

const getAllPathways = catchAsync(async (req, res) => {
  const filter = pick(req.query, ['title', 'author', 'user_id', 'tags']);
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const result = await pathwayService.getAllPathways(filter, options);
  res.send(result);
});

const getPathway = catchAsync(async (req, res) => {
  const pathway = await pathwayService.getPathwayByPathwayId(req.params.pathwayId);
  if (!pathway) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Pathway not found');
  }
  res.send(pathway);
});

const updatePathway = catchAsync(async (req, res) => {
  const pathway = await pathwayService.updatePathwayByPathwayId(req.params.pathwayId, req.body);
  res.send(pathway);
});

const deletePathway = catchAsync(async (req, res) => {
  await pathwayService.deletePathwayByPathwayId(req.params.pathwayId);
  res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
  createPathway,
  getPathways,
  getAllPathways,
  getPathway,
  updatePathway,
  deletePathway,
};
