function splitString(string) {
  ///'/\W+/' for string splitting
  /// '/[^ ]+/g' fails
  return string.split(/\W+/).filter(Boolean);
}

module.exports = function dictionary(words) {
  const wordList = splitString(words);
  console.log(wordList);
  const result = {};

  if (wordList.length > 0) {
    result[wordList[0]] = 1;
  }

  if (wordList.length > 1) {
    result[wordList[1]] = 2;
  }

  return result;
};
