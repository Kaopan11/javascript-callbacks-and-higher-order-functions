//Exercise #2: At Least Five Function
const studentScoresRoom1 = [90, 40, 67, 80, 100, 15, 86, 12, 99, 67];
const studentScoresRoom2 = [78, 98, 23, 15, 40, 12, 40, 67, 80, 100];
const studentScoresRoom3 = [67, 80, 100, 15, 12, 40, 67, 80, 100, 67];

function checkGradeOver70(score) {
  // Start coding here
  if (score > 70) {
    return true;
  }
  else if (score < 70) {
    return false;
  }
}

function atLeastFive(array, operation) {
  // Start coding here
  let studentPass = 0;

  for (let i = 0; i < array.length; i++) {
    if (operation(array[i])) {
      studentPass = studentPass + 1;
    }
  }

  // convert number to true/ false
  if (studentPass >= 5) {
    return true;
  }
  else {
    return false;
  }

};

// Using `atLeastFive` function here
let scoreRoom1Result = atLeastFive(studentScoresRoom1, checkGradeOver70);
let scoreRoom2Result = atLeastFive(studentScoresRoom2, checkGradeOver70);
let scoreRoom3Result = atLeastFive(studentScoresRoom3, checkGradeOver70);

console.log(scoreRoom1Result); //true
console.log(scoreRoom2Result); //false
console.log(scoreRoom3Result); //false

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
Ans: function checkGradeOver70() จุดสังเกตแบ่งออกเป็น 2 ช่วง
 1.1 ช่วงแรก โจทย์บอกว่าให้ function checkGradeOver70() มีหน้าที่ return นักเรียนที่มีคะแนนมากกว่า 70 ให้ผ่าน
 ถ้าคะแนนไม่ถึง 70 ไม่ให้ผ่าน
 1.2 ช่วงสอง สังเกตจาก โจทย์ที่บอกว่าให้ assign ผลลัพธ์จากการเรียกใช้ function atLeastFive()
 ทำให้มั่นใจได้ว่า checkGradeOver70() คือ Callback Function

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
Ans: function atLeastFive() -> จุดสังเกต 
1.1 จุดสังเกตแรก คือ โจทย์ที่บอกว่าให้ assign ผลลัพธ์จากการเรียกใช้ function atLeastFive() ให้กับตัวแปร scoreRoom1Result, scoreRoom2Result
และ scoreRoom3Result
1.2 จุดสังเกตสอง คือ parameter opeation ที่โจทย์กำหนดว่าให้รับค่า Callback Function สำหรับตรวจสอบว่าคะแนนของนักเรียนแต่ละคนในห้อง 
ผ่านเกณฑ์ตามที่โรงเรียนกำหนดหรือไม่

====================================
*/
