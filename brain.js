// Predict before the next input. Prefer the longest previously seen suffix.
function predictMove(history, random = Math.random) {
  for (let size = Math.min(history.length, 3); size >= 0; size--) {
    const context = history.slice(history.length - size);
    const counts = [0, 0, 0];
    for (let i = size; i < history.length; i++) {
      if (context.every((move, j) => history[i - size + j] === move)) counts[history[i]]++;
    }
    const best = Math.max(...counts);
    if (best || !size) {
      const ties = [0, 1, 2].filter(i => counts[i] === best);
      return ties[Math.floor(random() * ties.length)];
    }
  }
}

function createMatch() {
  const history = [];
  let prediction = predictMove(history);
  let points = 0;
  const kick = choice => {
    if (history.length === 7 || ![0,1,2].includes(choice)) return null;
    const guess = prediction;
    if (guess !== choice) points++;
    history.push(choice);
    if (history.length < 7) prediction = predictMove(history);
    return {guess, points, count:history.length, hit:guess === choice};
  };
  kick.scout=()=>prediction;
  return kick;
}
