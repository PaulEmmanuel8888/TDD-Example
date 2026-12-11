# TDD Example

The specification: write a func that takes a string and returns an object containing the words and the number of times they are used in that string.

Further specs:

- An empty string will return an empty object.
- A string must only use English words - punctuations and numbers are ignored.
- Words must be lowercase


Note: this regex: `/[^ ]+/g` can be used to split strings