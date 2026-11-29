const { PAGINATION } = require('../config/constants');

/**
 * Extract pagination params from query and build pagination metadata
 * @param {Object} query - req.query
 * @param {number} totalDocs - total document count
 * @returns {{ skip, limit, page, paginationMeta }}
 */
const paginate = (query, totalDocs) => {
  const page = Math.max(1, parseInt(query.page) || PAGINATION.DEFAULT_PAGE);
  const limit = Math.min(
    PAGINATION.MAX_LIMIT,
    Math.max(1, parseInt(query.limit) || PAGINATION.DEFAULT_LIMIT)
  );
  const skip = (page - 1) * limit;
  const totalPages = Math.ceil(totalDocs / limit);

  const paginationMeta = {
    total: totalDocs,
    page,
    limit,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };

  return { skip, limit, page, paginationMeta };
};

module.exports = paginate;
