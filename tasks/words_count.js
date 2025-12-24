const str = "apple banana orange apple";

function customSplit(str) {
  const result = [];
  let startIndex = 0;
  let endIndex = 0;
  let inWord = false;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      if (inWord) {
        result.push(str.substring(startIndex, endIndex));
        inWord = false;
      }
    } else {
      if (!inWord) {
        startIndex = i;
        inWord = true;
      }
      endIndex = i + 1;
    }
  }

  if (inWord) {
    result.push(str.substring(startIndex, endIndex));
  }

  return result;
}

const wordsQuantity = customSplit(str).reduce((acc, word) => {
  acc[word] = acc[word] ? acc[word] + 1 : 1;

  return acc;
}, {});

Object.keys(wordsQuantity).forEach((word) =>
  console.log(`${word}: ${wordsQuantity[word]}`)
);
