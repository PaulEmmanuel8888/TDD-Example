function splitString(string) {
  ///'/\W+/' for string splitting
  /// '/[^ ]+/g' fails
  return string.split(/\W+/).filter(Boolean);
}

module.exports = function dictionary(words) {
  const wordList = splitString(words);
  const result = {};
  wordList.forEach((word) => {
    result[word] = result[word] + 1 || 1;
  });

  return result;
};
