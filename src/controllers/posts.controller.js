const getAllPosts = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      data: {
        posts: [],
      },
    });
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      data: {
        post: {
          id: req.params.id,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
};