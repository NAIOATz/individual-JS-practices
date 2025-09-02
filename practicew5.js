const getPassingNames = (students) => {
    // const passingStudents = students.filter(student => student.score >= 70)
    // const passingNames = passingStudents.map(student => student.name.toUpperCase())
    // return passingNames

    return students.filter(student => student.score >= 70).map(student => student.name.toUpperCase())
}

const studentScores = [
    { name: 'Alice', score: 85 },
    { name: 'Bob', score: 92 },
    { name: 'Charlie', score: 68 },
    { name: 'David', score: 55 },
    { name: 'Eve', score: 78 }
];

const passingNames = getPassingNames(studentScores);
// console.log(passingNames); // Output: [ 'ALICE', 'BOB', 'EVE' ]



const array14 = [1, 30, 4, 21, 1000]
array14.sort((item1, item2) => item1 - item2)
array14.sort()
// console.log(array14)

const stds = [
  { id: 1, name: "Tisanai", email: "tisanai@sit.kmutt.ac.th" },
  { id: 1, name: "ada", email: "ada@sit.kmutt.ac.th" },
  { id: 5, name: "Boonchai", email: "boonchai@sit.kmutt.ac.th" },
  { id: 5, name: "boonchok", email: "boonchok@sit.kmutt.ac.th" },
  { id: 5, name: "Pornchai", email: "pornchai@sit.kmutt.ac.th" },
  { id: 5, name: "pichai", email: "pichai@sit.kmutt.ac.th" },
  { id: 2, name: "Suda", email: "suda@sit.kmutt.ac.th" },
]
 
console.log(stds.sort((a, b) => {
  const nameA = a.name.toUpperCase(); // ignore upper and lowercase
  const nameB = b.name.toUpperCase(); // ignore upper and lowercase
  if (nameA < nameB) {
    return -1;
  }
  if (nameA > nameB) {
    return 1;
  }

  // names must be equal
  return 0;
}))



