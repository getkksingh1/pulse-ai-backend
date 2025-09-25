const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const nodeSchema = mongoose.Schema({
  x: Number,
  y: Number,
  id: { type: String, required: true },
  data: {
    name: String,
    text: String,
    prompt: String,
    isStart: Boolean,
    condition: String,
    globalPrompt: String,
    modelOptions: {
      modelType: String,
      temperature: Number,
      skipUserResponse: Boolean,
    },
  },
  type: { type: String, required: true },
  width: Number,
  height: Number,
  dragging: Boolean,
  position: {
    x: Number,
    y: Number,
  },
  selected: Boolean,
  positionAbsolute: {
    x: Number,
    y: Number,
  },
}, { _id: false });

const edgeSchema = mongoose.Schema({
  id: { type: String, required: true },
  data: {
    label: String,
  },
  type: String,
  source: { type: String, required: true },
  target: { type: String, required: true },
  animated: Boolean,
  selected: Boolean,
  sourceHandle: String,
  targetHandle: String,
}, { _id: false });

const pathwaySchema = mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    pathway_id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    nodes: [nodeSchema],
    edges: [edgeSchema],
    stars: {
      type: Number,
      default: 0,
    },
    clones: {
      type: Number,
      default: 0,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    tags: [String],
    user_id: {
      type: String,
      required: true,
      trim: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // Using custom created_at field
    collection: 'pathways', // Explicitly set collection name
  }
);

// add plugin that converts mongoose to json
pathwaySchema.plugin(toJSON);
pathwaySchema.plugin(paginate);

/**
 * Check if pathway_id exists
 * @param {string} pathway_id - The pathway's unique identifier
 * @param {ObjectId} [excludePathwayId] - The id of the pathway to be excluded
 * @returns {Promise<boolean>}
 */
pathwaySchema.statics.isPathwayIdTaken = async function (pathway_id, excludePathwayId) {
  const pathway = await this.findOne({ pathway_id, _id: { $ne: excludePathwayId } });
  return !!pathway;
};

/**
 * @typedef Pathway
 */
const Pathway = mongoose.model('Pathway', pathwaySchema);

module.exports = Pathway;
