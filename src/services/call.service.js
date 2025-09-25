const httpStatus = require('http-status');
const axios = require('axios');
const config = require('../config/config');
const ApiError = require('../utils/ApiError');

/**
 * Get all calls from Bland AI
 * @param {Object} options - Query options
 * @param {number} [options.limit] - Maximum number of results per page
 * @param {number} [options.offset] - Number of records to skip
 * @returns {Promise<Object>}
 */
const getCalls = async (options = {}) => {
  try {
    const { limit, offset } = options;
    
    // Build query parameters
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    if (offset) params.append('offset', offset.toString());
    
    const url = `${config.bland.baseUrl}/calls${params.toString() ? `?${params.toString()}` : ''}`;
    
    const response = await axios.get(url, {
      headers: {
        'authorization': config.bland.apiKey,
        'Content-Type': 'application/json',
      },
    });
    
    if (response.data.status !== 'success') {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Failed to fetch calls from Bland AI');
    }
    
    return response.data;
  } catch (error) {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      throw new ApiError(
        error.response.status,
        error.response.data?.message || 'Failed to fetch calls from Bland AI'
      );
    } else if (error.request) {
      // The request was made but no response was received
      throw new ApiError(httpStatus.SERVICE_UNAVAILABLE, 'Bland AI service is unavailable');
    } else {
      // Something happened in setting up the request that triggered an Error
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, error.message);
    }
  }
};

/**
 * Get a specific call by ID from Bland AI
 * @param {string} callId - The call ID
 * @returns {Promise<Object>}
 */
const getCallById = async (callId) => {
  try {
    const url = `${config.bland.baseUrl}/calls/${callId}`;
    
    const response = await axios.get(url, {
      headers: {
        'authorization': config.bland.apiKey,
        'Content-Type': 'application/json',
      },
    });
    
    // For individual call details, Bland AI returns the call data directly
    // without a status wrapper, unlike the list calls API
    return response.data;
  } catch (error) {
    if (error.response) {
      if (error.response.status === 404) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Call not found');
      }
      throw new ApiError(
        error.response.status,
        error.response.data?.message || 'Failed to fetch call from Bland AI'
      );
    } else if (error.request) {
      throw new ApiError(httpStatus.SERVICE_UNAVAILABLE, 'Bland AI service is unavailable');
    } else {
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, error.message);
    }
  }
};

/**
 * Get call recording by call ID from Bland AI
 * @param {string} callId - The call ID
 * @returns {Promise<Object>}
 */
const getCallRecording = async (callId) => {
  try {
    const url = `${config.bland.baseUrl}/recordings/${callId}`;
    
    const response = await axios.get(url, {
      headers: {
        'authorization': config.bland.apiKey,
        'Content-Type': 'application/json',
      },
    });
    
    return response.data;
  } catch (error) {
    if (error.response) {
      if (error.response.status === 404) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Call recording not found');
      }
      throw new ApiError(
        error.response.status,
        error.response.data?.message || 'Failed to fetch call recording from Bland AI'
      );
    } else if (error.request) {
      throw new ApiError(httpStatus.SERVICE_UNAVAILABLE, 'Bland AI service is unavailable');
    } else {
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, error.message);
    }
  }
};

module.exports = {
  getCalls,
  getCallById,
  getCallRecording,
};
