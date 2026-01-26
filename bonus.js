//~ Assignment 4 ~//

// **** Bonus **** //

var longestCommonPrefix = function (arr) {
  if (arr.length >= 1 && arr.length <= 200) {
    let commonPrefixes = [];
    for (let i = 0; i < arr[0].length && i < 200; i++) {
      if (arr[0].length >= 0 && arr[0].length <= 200) {
        let isMatching = true;
        for (let j = 1; j < arr.length; j++) {
          if (arr[j].length >= 0 && arr[j].length <= 200) {
            if (arr[j][i] !== arr[0][i]) {
              isMatching = false;
              break;
            }
          } else {
            return "Each string must be between 0 and 200 length";
          }
        }
        if (isMatching) {
          commonPrefixes.push(arr[0][i]);
        } else {
          break;
        }
      } else {
        return "Each string must be between 0 and 200 length";
      }
    }
    return commonPrefixes.join("");
  } else {
    return "Array length must be between 1 and 200";
  }
};

console.log(longestCommonPrefix(["flower", "flow", "flight"]));
console.log(longestCommonPrefix(["dog", "racecar", "car"]));
