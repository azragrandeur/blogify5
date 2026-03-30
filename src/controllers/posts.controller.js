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

const createPost = (req, res) => {
  const { title, content } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      error: "Title is required",
    });
  }

  if (!content) {
    return res.status(400).json({
      success: false,
      error: "Content is required",
    });
  }

  return res.status(201).json({
    success: true,
    data: {
      message: `Post created with title: ${title}`,
      post: {
        title,
        content,
      },
    },
  });
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
};