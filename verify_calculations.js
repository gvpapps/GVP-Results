function calculateGrade(marks) {
  if (marks === null || marks === undefined || marks === '') return ' ';
  const m = Number(marks);
  if (isNaN(m) || m < 0) return ' ';
  if (m >= 91) return 'अ-१';
  if (m >= 81) return 'अ-२';
  if (m >= 71) return 'ब-१';
  if (m >= 61) return 'ब-२';
  if (m >= 51) return 'क-१';
  if (m >= 41) return 'क-२';
  if (m >= 33) return 'ड';
  if (m >= 21) return 'ई-१';
  return 'ई-२';
}

function calculateStudentResults(student, subjects, maxMarksPerSubject = 100) {
  let s1Total = 0;
  let s2Total = 0;
  let s1Count = 0;
  let s2Count = 0;

  const s1Grades = {};
  const s2Grades = {};

  subjects.forEach(subj => {
    const m1 = student.sem1Marks[subj];
    if (m1 !== null && m1 !== undefined && m1 !== '' && !isNaN(m1)) {
      s1Total += Number(m1);
      s1Count++;
      s1Grades[subj] = calculateGrade(m1);
    } else {
      s1Grades[subj] = ' ';
    }

    const m2 = student.sem2Marks[subj];
    if (m2 !== null && m2 !== undefined && m2 !== '' && !isNaN(m2)) {
      s2Total += Number(m2);
      s2Count++;
      s2Grades[subj] = calculateGrade(m2);
    } else {
      s2Grades[subj] = ' ';
    }
  });

  const hasMarks = s1Count > 0 || s2Count > 0;
  const annualAvg = hasMarks ? Math.round((s1Total + s2Total) / 2) : 0;
  const totalMaxMarks = subjects.length * maxMarksPerSubject;
  const percentage = hasMarks ? Number(((annualAvg / totalMaxMarks) * 100).toFixed(2)) : 0;
  const overallGrade = hasMarks ? calculateGrade(percentage) : ' ';

  return {
    s1Total,
    s2Total,
    annualAvg,
    totalMaxMarks,
    percentage,
    overallGrade,
    s1Grades,
    s2Grades,
    resultStatus: percentage >= 33 ? 'पुढील इयत्तेत प्रवेश पात्र (उत्तीर्ण)' : (hasMarks ? 'प्रगत करणे आवश्यक' : ' ')
  };
}

// Test with Monika Chimate from Class 4
const monika = {
  roll: 1,
  name: "मोनिका गजानन चिमटे",
  gender: "मुलगी",
  presentDays: 175,
  sem1Marks: { "मराठी": 60, "इंग्रजी": 49, "गणित": 55, "प.अ-1व2": 52, "कला": 42, "कार्या": 50, "शाशि": 50 },
  sem2Marks: { "मराठी": 52, "इंग्रजी": 63, "गणित": 60, "प.अ-1व2": 58, "कला": 55, "कार्या": 57, "शाशि": 62 }
};

const subjects = ['मराठी', 'इंग्रजी', 'गणित', 'प.अ-1व2', 'कला', 'कार्या', 'शाशि'];
const res = calculateStudentResults(monika, subjects);
console.log('Calculation test for Monika Chimate:');
console.log(res);

console.log('Expected: s1Total=358, s2Total=407, annualAvg=383, percentage=54.71, overallGrade=क-१');
if (res.s1Total === 358 && res.s2Total === 407 && res.annualAvg === 383 && res.percentage === 54.71 && res.overallGrade === 'क-१') {
  console.log('TEST PASSED! Exact match with Excel output.');
} else {
  console.log('TEST FAILED!');
}
