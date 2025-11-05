const  makeIdFunc = () => {
let makeId = 0;

return  makeSecondIdFunc = () => {
  makeId = makeId + 1;
  return makeId;
};

};
// const makeId1 = makeIdFunc()
// const makeId2 = makeIdFunc()
// console.log(makeId1())
// console.log(makeId1())
// console.log(makeId1())
// console.log(makeId2())
// console.log(makeId1())
// console.log(makeId2())

const makePasswordChecker = (correctPassword) => { 
  let password = 0 
  return passwordCheck = (guess) => {
    if (password >= 3) {
      return "Account locked"
    }
    password = password + 1;
    return guess === correctPassword ? true : false
  }

};

const makeMultiplier = (multiplier) => { 
  const multiplyFunc = (array) => {
    return array.map((number) => number * multiplier)
  }
  return multiplyFunc
};

const makeFilterByLength = (length) => {
return lengthFunc = (arr) => {
  return arr.filter((word) => word.length <= length)
}
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade <= 100 && grade >= 0) {
        grades.push(grade)
        return true
      } else {
        return false
      }
    },
    getAverage() {
     return grades.reduce((acc, cur) => acc + cur, 0) / grades.length
    }
  }
};

const makeShoppingList = () => {
  const items = [];

};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
