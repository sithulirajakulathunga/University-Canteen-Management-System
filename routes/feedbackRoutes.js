const express = require("express");
const router = express.Router();
const feedbackModel = require("../models/feedbackModel");

//CREATE -add new feedback
router.post("/",async(req,res) => {
    try{
        const { studentName,rating,comment} =req.body;
        if(!studentName || !comment || !Number.isInteger(Number(rating))||Number(rating)<1||Number(rating)>5){
            return res.status(400).json({
                message: "Please provide valid feedback details"
            });

        }
        await feedbackModel.createFeedback(
            studentName,
            Number(rating),
            comment
        );
        res.status(201).json ({
            message: "Feedback submitted succesfully"
        });

    }catch(error){
        res.status(500).json({
            message: "Error submitting feedback",
            error:error.message
        });
    }

});
// READ- Get all feedback
router.get("/",async(req,res) =>{
    try{
        const[feedback] = await feedbackModel.getAllFeedback();
        res.status(200).json(feedback);
    }catch(error){
        res.status(500).json({
            message: "Error retrieving feedback",
            error:error.message
        });
    }

});

//READ -GET feedback statistics
router.get("/stats",async(req,res) =>{
    try{
        const[stats] =await feedbackModel.getFeedbackStats();
        res.status(200).json(stats[0]);

    }catch(error){
        res.status(500).json({
            message: "Error retriving feedback statistics",
            error:error.message
        }
        );
    }
});
//UPDATE -Update existing feedback
router.put("/:id",async(req,res)=>{
    try{
        const feedbackId =Number(req.params.id);
        const{studentName,rating,comment}=req.body;
        if(!Number.isInteger(feedbackId)||feedbackId<=0){
            return res.status(400).json({
                message:"Invalid feedback ID"
            });
        }
        if(!studentName||!comment||!Number.isInteger(Number(rating))||
        Number(rating)<1||Number(rating)>5){
            return res.status(400).json({
                message:"Please provide valid feedback details"
            });
        }
        const[result]=await feedbackModel.updateFeedback(
            feedbackId,
            studentName,
            Number(rating),
            comment
        );
        if(result.affectedRows===0){
            return res.status(404).json({
                message: "Feedback not found"
            });
        }
        res.status(200).json({
            message:"Feedback updating succesfully"

        });
    }catch(error){
        res.status(500).json({
            message:"Error updating feedback",
            error:error.message
        });
    }
});
//DELETE feedback
router.delete("/:id", async (req, res) => {
    try {
        const feedbackId = Number(req.params.id);

        if (!Number.isInteger(feedbackId) || feedbackId <= 0) {
            return res.status(400).json({
                message: "Invalid feedback ID"
            });
        }

        const [result] = await feedbackModel.deleteFeedback(feedbackId);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Feedback not found"
            });
        }

        res.status(200).json({
            message: "Feedback deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting feedback",
            error: error.message
        });
    }
});
module.exports =router;






    
