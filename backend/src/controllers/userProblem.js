const Problem = require("../models/problem");
const User = require("../models/user");
const Submission = require("../models/submission");

const createProblem = async (req, res) => {
  try {

    const {
      title,
      description,
      difficulty,
      tags,
      visibleTestCases,
      hiddenTestCases,
      startCode,
      referenceSolution,
    } = req.body;

    // Validation
    if (
      !title ||
      !description ||
      !difficulty ||
      !visibleTestCases ||
      !referenceSolution
    ) {
      return res.status(400).send("Missing required fields");
    }

    // Save directly in DB
    const savedProblem = await Problem.create({
      title,
      description,
      difficulty,
      tags,
      visibleTestCases,
      hiddenTestCases,
      startCode,
      referenceSolution,
      problemCreator: req.result._id,
    });

    res.status(201).json({
      success: true,
      message: "Problem Saved Successfully",
      problem: savedProblem,
    });

  } catch (err) {

    console.log("Create problem error:", err);

    res.status(500).send("Server Error: " + err.message);
  }
};

const updateProblem = async (req, res) => {

  const { id } = req.params;

  try {

    if (!id) {
      return res.status(400).send("Missing Id Field");
    }

    const DsaProblem = await Problem.findById(id);

    if (!DsaProblem) {
      return res.status(404).send("ID is not Present in the server");
    }

    const newProblem = await Problem.findByIdAndUpdate(
      id,
      { ...req.body },
      { runValidators: true, new: true }
    );

    res.status(200).send(newProblem);

  } catch (error) {

    res.status(500).send("Error : " + error);

  }
};

const deleteProblem = async (req, res) => {

  const { id } = req.params;

  try {

    if (!id)
      return res.status(400).send("Id is Missing");

    const deletedProblem = await Problem.findByIdAndDelete(id);

    if (!deletedProblem) {
      return res.status(404).send("Problem is missing");
    }

    res.status(200).send("Successfully Deleted");

  } catch (error) {

    res.status(500).send("Error" + error);

  }
};

const getProblemById = async (req, res) => {

  const { id } = req.params;

  try {

    if (!id)
      return res.status(400).send("Id is Missing");

    const getProblem = await Problem.findById(id).select(
      '_id title description difficulty tags visibleTestCases startCode referenceSolution'
    );

    if (!getProblem) {
      return res.status(404).send("Problem is missing");
    }

    res.status(200).send(getProblem);

  } catch (error) {

    res.status(500).send("Error" + error);

  }
};

const getAllProblem = async (req, res) => {

  try {

    const getProblem = await Problem.find({}).select(
      '_id title difficulty tags'
    );

    if (getProblem.length == 0) {
      return res.status(404).send("Problem is missing");
    }

    res.status(200).send(getProblem);

  } catch (error) {

    res.status(500).send("Error" + error);

  }
};

const solvedAllProblembyUser = async (req, res) => {

  try {

    const userId = req.result._id;

    const user = await User.findById(userId).populate({
      path: "problemSolved",
      select: "_id title difficulty tags"
    });

    res.status(200).json({
      problems: user.problemSolved,
      count: user.problemSolved.length,
      message: "Solved problems fetched successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });

  }
};

const submittedProblem = async (req, res) => {

  try {

    const userId = req.result._id;

    const problemId = req.params.pid;

    const ans = await Submission.find({ userId, problemId });

    if (ans.length == 0)
      return res.status(200).send("No submission is Present");

    res.status(200).send(ans);

  } catch (error) {

    res.status(500).send("Internal Server Error");

  }
};

module.exports = {
  createProblem,
  updateProblem,
  deleteProblem,
  getProblemById,
  getAllProblem,
  solvedAllProblembyUser,
  submittedProblem
};