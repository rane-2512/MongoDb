// 1. Find students who have more than 2 hobbies
db.Students.find({
  $expr: { $gt: [ { $size: "$Hobbies" }, 2 ] }
});

// 2. Update grades of all students with Fees > 25000
db.Students.updateMany(
  { Fees: { $gt: 25000 } },
  { $set: { Grade: "A" } }
);

// 3. Find students whose name starts with 'S'
db.Students.find({
  StudName: { $regex: /^S/i }
});

// 4. Find students whose hobbies include BOTH Reading & Cycling
db.Students.find({
  Hobbies: { $all: ["Reading", "Cycling"] }
});

// 5. Increase Fees of all students by 10%
db.Students.updateMany(
  {},
  { $mul: { Fees: 1.10 } }
);

// 6. Find students with Fees between 20000–30000 AND Grade not 'C'
db.Students.find({
  $and: [
    { Fees: { $gte: 20000, $lte: 30000 } },
    { Grade: { $nin: ["C"] } }
  ]
});

// 7. Group students by Grade and count them
db.Students.aggregate([
  { $group: { _id: "$Grade", Count: { $sum: 1 } } }
]);

// 8. Find student with highest Fees
db.Students.find().sort({ Fees: -1 }).limit(1);

// 9. Find students whose name has exactly 5 characters
db.Students.find({
  StudName: { $regex: /^.{5}$/ }
});

// 10. Add a new hobby without removing existing hobbies
db.Students.updateOne(
  { StudName: "Kiran" },
  { $push: { Hobbies: "Swimming" } }
);

// 11. Remove a hobby from a student’s hobby list
db.Students.updateOne(
  { StudName: "Kiran" },
  { $pull: { Hobbies: "Reading" } }
);

// 12. Find students whose Fees are NOT between 22000–26000
db.Students.find({
  Fees: { $not: { $gte: 22000, $lte: 26000 } }
});

// 13. Find students with even or odd roll numbers
db.Students.find({ StudRollNo: { $mod: [2, 0] } }); // Even
db.Students.find({ StudRollNo: { $mod: [2, 1] } }); // Odd

// 14. Rename field Fees → TotalFees
db.Students.updateMany(
  {},
  { $rename: { "Fees": "TotalFees" } }
);

// 15. Find students who do NOT have hobby 'Reading'
db.Students.find({
  Hobbies: { $nin: ["Reading"] }
});

// 16. Delete all students with Fees < 20000
db.Students.deleteMany({
  Fees: { $lt: 20000 }
});

// 17. Find students whose name ends with 'a'
db.Students.find({
  StudName: { $regex: /a$/i }
});

// 18. Project only StudName and Grade
db.Students.find(
  {},
  { StudName: 1, Grade: 1, _id: 0 }
);

// 19. Count students with more than 3 hobbies
db.Students.aggregate([
  { $match: { $expr: { $gt: [ { $size: "$Hobbies" }, 3 ] } } },
  { $count: "TotalStudents" }
]);

// 20. Find students with at least one hobby starting with 'C'
db.Students.find({
  Hobbies: { $regex: /^C/i }
});
