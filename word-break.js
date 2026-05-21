const dict = [
  "this", "th", "is", "famous", "Word", "break",
  "b", "r", "e", "a", "k", "br", "bre", "brea", "ak", "problem"
];

const str = "Wordbreakproblem";

function wordBreak(s, result = []) {
  if (s.length === 0) {
    console.log(result.join(" "));
    return;
  }

  for (let word of dict) {
    if (s.startsWith(word)) {
      wordBreak(s.slice(word.length), [...result, word]);
    }
  }
}

wordBreak(str);