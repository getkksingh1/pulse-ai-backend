const httpStatus = require('http-status');
const { Pathway } = require('../models');
const ApiError = require('../utils/ApiError');

/**
 * Get pathway by pathway_id
 * @param {string} pathway_id
 * @returns {Promise<Pathway>}
 */
const getPathwayByPathwayId = async (pathway_id) => {
  const pathway = await Pathway.findOne({ pathway_id });
  if (!pathway) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Pathway not found');
  }
  return pathway;
};

/**
 * Get pathway by id
 * @param {ObjectId} id
 * @returns {Promise<Pathway>}
 */
const getPathwayById = async (id) => {
  const pathway = await Pathway.findById(id);
  if (!pathway) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Pathway not found');
  }
  return pathway;
};

/**
 * Query for pathways
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const queryPathways = async (filter, options) => {
  const pathways = await Pathway.paginate(filter, options);
  return pathways;
};

/**
 * Get all pathways with specific fields only
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getAllPathways = async (filter, options) => {
  // Select only specific fields
  const selectFields = '_id title description pathway_id stars clones tags created_at';
  
  // Parse options
  const limit = options.limit && parseInt(options.limit, 10) > 0 ? parseInt(options.limit, 10) : 10;
  const page = options.page && parseInt(options.page, 10) > 0 ? parseInt(options.page, 10) : 1;
  const skip = (page - 1) * limit;
  
  // Handle sorting
  let sort = 'created_at';
  if (options.sortBy) {
    const sortingCriteria = [];
    options.sortBy.split(',').forEach((sortOption) => {
      const [key, order] = sortOption.split(':');
      sortingCriteria.push((order === 'desc' ? '-' : '') + key);
    });
    sort = sortingCriteria.join(' ');
  }
  
  // Execute queries
  const countPromise = Pathway.countDocuments(filter).exec();
  const docsPromise = Pathway.find(filter)
    .select(selectFields)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .exec();
  
  const [totalResults, results] = await Promise.all([countPromise, docsPromise]);
  const totalPages = Math.ceil(totalResults / limit);
  
  return {
    results,
    page,
    limit,
    totalPages,
    totalResults,
  };
};

/**
 * Create a pathway
 * @param {Object} pathwayBody
 * @returns {Promise<Pathway>}
 */
const createPathway = async (pathwayBody) => {
  if (await Pathway.isPathwayIdTaken(pathwayBody.pathway_id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Pathway ID already taken');
  }
  return Pathway.create(pathwayBody);
};

/**
 * Update pathway by pathway_id
 * @param {string} pathway_id
 * @param {Object} updateBody
 * @returns {Promise<Pathway>}
 */
const updatePathwayByPathwayId = async (pathway_id, updateBody) => {
  const pathway = await getPathwayByPathwayId(pathway_id);
  if (updateBody.pathway_id && (await Pathway.isPathwayIdTaken(updateBody.pathway_id, pathway.id))) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Pathway ID already taken');
  }
  Object.assign(pathway, updateBody);
  await pathway.save();
  return pathway;
};

/**
 * Delete pathway by pathway_id
 * @param {string} pathway_id
 * @returns {Promise<Pathway>}
 */
const deletePathwayByPathwayId = async (pathway_id) => {
  const pathway = await getPathwayByPathwayId(pathway_id);
  await pathway.remove();
  return pathway;
};

module.exports = {
  createPathway,
  queryPathways,
  getAllPathways,
  getPathwayById,
  getPathwayByPathwayId,
  updatePathwayByPathwayId,
  deletePathwayByPathwayId,
};
