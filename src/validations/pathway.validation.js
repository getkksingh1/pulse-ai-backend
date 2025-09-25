const Joi = require('joi');

const nodeSchema = Joi.object().keys({
  x: Joi.number(),
  y: Joi.number(),
  id: Joi.string().required(),
  data: Joi.object().keys({
    name: Joi.string(),
    text: Joi.string(),
    prompt: Joi.string(),
    isStart: Joi.boolean(),
  }),
  type: Joi.string().required(),
  width: Joi.number(),
  height: Joi.number(),
  dragging: Joi.boolean(),
  position: Joi.object().keys({
    x: Joi.number(),
    y: Joi.number(),
  }),
  selected: Joi.boolean(),
  positionAbsolute: Joi.object().keys({
    x: Joi.number(),
    y: Joi.number(),
  }),
});

const edgeSchema = Joi.object().keys({
  id: Joi.string().required(),
  data: Joi.object().keys({
    label: Joi.string(),
  }),
  type: Joi.string(),
  source: Joi.string().required(),
  target: Joi.string().required(),
  animated: Joi.boolean(),
  selected: Joi.boolean(),
  sourceHandle: Joi.string().allow(null),
  targetHandle: Joi.string().allow(null),
});

const createPathway = {
  body: Joi.object().keys({
    id: Joi.number().required(),
    title: Joi.string().required(),
    description: Joi.string(),
    pathway_id: Joi.string().required(),
    nodes: Joi.array().items(nodeSchema),
    edges: Joi.array().items(edgeSchema),
    stars: Joi.number().min(0).default(0),
    clones: Joi.number().min(0).default(0),
    author: Joi.string().required(),
    tags: Joi.array().items(Joi.string()),
    user_id: Joi.string().required(),
    created_at: Joi.date().default(Date.now),
  }),
};

const getPathways = {
  query: Joi.object().keys({
    title: Joi.string(),
    author: Joi.string(),
    user_id: Joi.string(),
    tags: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getAllPathways = {
  query: Joi.object().keys({
    title: Joi.string(),
    author: Joi.string(),
    user_id: Joi.string(),
    tags: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getPathway = {
  params: Joi.object().keys({
    pathwayId: Joi.string().required(),
  }),
};

const updatePathway = {
  params: Joi.object().keys({
    pathwayId: Joi.string().required(),
  }),
  body: Joi.object()
    .keys({
      id: Joi.number(),
      title: Joi.string(),
      description: Joi.string(),
      pathway_id: Joi.string(),
      nodes: Joi.array().items(nodeSchema),
      edges: Joi.array().items(edgeSchema),
      stars: Joi.number().min(0),
      clones: Joi.number().min(0),
      author: Joi.string(),
      tags: Joi.array().items(Joi.string()),
      user_id: Joi.string(),
    })
    .min(1),
};

const deletePathway = {
  params: Joi.object().keys({
    pathwayId: Joi.string().required(),
  }),
};

module.exports = {
  createPathway,
  getPathways,
  getAllPathways,
  getPathway,
  updatePathway,
  deletePathway,
};
