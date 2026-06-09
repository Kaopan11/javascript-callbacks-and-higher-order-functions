// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];


// addSalary is callback function
function addSalary5000(previousSalary) {
  // Start coding here
  return previousSalary + 5000;
}

// forEach is High Order Function
function forEach(array, operation) {
  // Start coding here
  let newSalary = [];

  for (let i = 0; i < array.length; i++) {
    newSalary.push(operation(array[i]));
  }

  return newSalary;

}

// Using `forEach` function here

let newEmployeeSalaries = forEach(employeeSalaries, addSalary5000);

console.log(newEmployeeSalaries); // [25005, 45000, 37000, 19500, 349000]

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
Ans: function addSalary5000() -> จุดสังเกตแบ่งออกเป็น 2 ช่วง
 1.1 ช่วงแรก โจทย์บอกว่าให้ function addSalary5000 มีหน้าที่ return เงินเดือนใหม่ให้พนักงาน 5,000 บาท
 1.2 ช่วงสอง สังเกตจาก โจทย์ที่บอกว่าให้ assign ผลลัพธ์จากการเรียกใช้ function forEach
 ทำให้มั่นใจได้ว่า addSalary5000 คือ Callback Function

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
Ans: function forEach() -> จุดสังเกต 
1.1 จุดสังเกตแรก คือ โจทย์ที่บอกว่าให้ assign ผลลัพธ์จากการเรียกใช้ function forEach ให้กับตัวแปร newEmployeeSalaries 
1.2 จุดสังเกตสอง คือ parameter opeation ที่โจทย์กำหนดว่าให้รับค่า Callback Function สำหรับคำนวณเงินเดือนแต่ละคน

====================================
*/
