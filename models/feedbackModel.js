const db = require("../config/db");
//save a new feedback
function createFeedback(studentName,rating,comment){
    return db.promise().execute(
        
        `INSERT INTO feedback
        (student_name,rating,comment)
        VALUES (?,?,?)`,
        [studentName,rating,comment]

    );
}

//Get all feedbacks
function getAllFeedback(){
return db.promise().execute(
`SELECT * FROM feedback
ORDER BY created_at DESC`
);}
function getFeedbackStats(){
    return db.promise().execute(`
        SELECT
        COUNT(*) AS totalFeedback,
        COALESCE(ROUND(AVG(rating),2), 0) AS averageRating,
        SUM(rating =5) AS fiveStars,
        SUM(rating =4) AS fourStars,
        SUM(rating =3) AS threeStars,
        SUM(rating =2) AS twoStars,
        SUM(rating =1) AS oneStar
    FROM feedback
    `);
}
function deleteFeedback(feedbackId){
    return db.promise().execute(
        "DELETE FROM feedback WHERE feedback_id = ?",
        [feedbackId]
    
    );
}
module.exports={
    createFeedback,
    getAllFeedback,
    getFeedbackStats,
    deleteFeedback,
};



