const resumeModel = require("../Models/resume");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const path = require("path");
const { CohereClient } = require("cohere-ai");

const cohere = new CohereClient({
  token: "V4VIHYUO0alSf5Kk8cIzlBecZMZqj5KG5xMgPFis",
});

exports.addResume = async (req, res) => {
  try {
    const { job_desc, user } = req.body;
    // console.log(req.file);
    // console.log(job_desc,user);

    const pdfBuffer = req.file.buffer || null;
    const pdfPath = req.file.path;
    const fs = require("fs");
    const dataBuffer = fs.readFileSync(pdfPath);
    const pdfData = await pdfParse(dataBuffer);
    const prompt = `
        You are a resume scoring assistant. You will be given a job description and a resume. You need to score the resume based on how well it matches the job description. The score should be between 0 and 100. You should also provide a brief explanation of why you gave that score.

        Job Description: ${job_desc}
        Resume: ${pdfData.text}
        Return only the score and the explanation in the following format:
        Score: XX
        Explanation: ...
        `;

    const response = await cohere.chat({
      model: "command-a-03-2025",
      message: prompt,
      temperature: 0.7,
    });
    let result = response.text;
    // console.log(result);

    const match = result.match(/Score:\s*(\d+)/);
    const score = match ? parseInt(match[1],10) : null;

    const reasonMatch = result.match(/Explanation:\s*([\s\S]*)/);
    const reason = reasonMatch ? reasonMatch[1].trim() : null;

    const newResume = new resumeModel({
      user,
      resume_name: req.file.originalname,
      job_desc,
      score,
      feedback: reason,
    });
    await newResume.save();

    fs.unlinkSync(pdfPath);

    res.status(200).json({ message: "Resume added successfully", data: newResume });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error", message: err.message });
  }
};


exports.getAllResumesForUser = async (req, res) => {
  try{
    const user = req.params.user;
    let resumes = await resumeModel.find({}).sort({createdAt: -1});
    return res.status(200).json({message:'Fetched All Histories', resumes: resumes});
  }catch(err){
    console.log(err);
    return res.status(500).json({error:'Server Error', message: err.message});
  }
};


exports.getResumesForAdmin = async (req, res) => {
  try{
    let resumes = await resumeModel.find({user:user}).sort({createdAt: -1}).populate('user');
    return res.status(200).json({message:'Your Previous History', data: resumes});
  }catch(err){
    console.log(err);
    return res.status(500).json({error:'Server Error', message: err.message});
  }
}