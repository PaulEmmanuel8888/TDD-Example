function splitString(string) {
  ///'/\W+/' for string splitting
  /// '/[^ ]+/g' fails
  return string.split(/\W+/).filter(Boolean);
}

module.exports = function dictionary(words) {
  return (splitString(words) || []).reduce((curr, next) => {
    curr[next] = curr[next] + 1 || 1;
    return curr;
  }, {});
};
