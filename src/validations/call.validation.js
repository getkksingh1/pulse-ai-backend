const Joi = require('joi');

const getCalls = {
  query: Joi.object().keys({
    limit: Joi.number().integer().min(1).max(100),
    offset: Joi.number().integer().min(0),
  }),
};

const getCall = {
  params: Joi.object().keys({
    callId: Joi.string().required(),
  }),
};

const getCallRecording = {
  params: Joi.object().keys({
    callId: Joi.string().required(),
  }),
};

module.exports = {
  getCalls,
  getCall,
  getCallRecording,
};
