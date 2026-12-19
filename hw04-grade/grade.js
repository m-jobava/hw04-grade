// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;
if (score >= 91) {
    grade = "A";
}
else if (score >= 81) {
    grade = "B";
}
else if (score >= 71) {
    grade = "C";
}
else if (score >= 61) {
    grade = "D";
}
else if (score >= 51) {
    grade = "E";
}
else {
    grade = "F";
}
console.log('grade:',grade)


let result;
if (score >= 51)
{
    result = 'passed'
} else {
    result = 'not passed';
}
console.log(result)



switch (grade){
    case 'A': {
        console.log("excellent");
        break; 
    }
    case 'B': {
        console.log('very good');
        break;
    }
    case 'C': {
        console.log('good');
        break;
    }
    case 'D': {
        console.log('not bad');
        break;
    }
    case 'E': {
        console.log('passed');
        break;
    }
    default: {
        cosnole.log('not passed');
    }
}