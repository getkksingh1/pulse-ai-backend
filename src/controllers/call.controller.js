const httpStatus = require('http-status');
const pick = require('../utils/pick');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { callService } = require('../services');

const getCalls = catchAsync(async (req, res) => {
  const options = pick(req.query, ['limit', 'offset']);
  const result = await callService.getCalls(options);
  res.send(result);
});

const getCall = catchAsync(async (req, res) => {
  const call = await callService.getCallById(req.params.callId);
  if (!call) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Call not found');
  }
  res.send(call);
});

const getCallRecording = catchAsync(async (req, res) => {
  const recording = await callService.getCallRecording(req.params.callId);
  if (!recording) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Call recording not found');
  }
  res.send(recording);
});

module.exports = {
  getCalls,
  getCall,
  getCallRecording,
};
