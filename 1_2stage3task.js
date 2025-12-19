function sieve(limit) {
  if (limit < 2) return [];
  const isPrime = new Array(limit + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let i = 2; i * i <= limit; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= limit; j += i) {
        isPrime[j] = false;
      }
    }
  }
  return Array.from({ length: limit + 1 }, (_, i) => i).filter(i => isPrime[i]);
}

function findPrimes(start, end) {
  if (start < 2) start = 2;
  if (start > end) return [];

  const sqrtEnd = Math.floor(Math.sqrt(end)) + 1;
  const smallPrimes = sieve(sqrtEnd);

  let primes = [];
  const chunkSize = 100000;
  const total = end - start + 1;
  let processed = 0;
  let progress = 0;
  const startTime = performance.now();

  function processChunk(offset) {
    const segStart = Math.max(start, start + offset * chunkSize);
    const segEnd = Math.min(end, segStart + chunkSize - 1);
    if (segStart > end) {
      const time = performance.now() - startTime;
      console.log(`Found ${primes.length} primes in ${time.toFixed(2)} ms`);
      return;
    }

    const segLen = segEnd - segStart + 1;
    const isPrime = new Array(segLen).fill(true);

    for (let p of smallPrimes) {
      if (p * p > segEnd) break;
      const firstMultiple = Math.ceil(segStart / p) * p;
      for (let m = Math.max(firstMultiple, p * p); m <= segEnd; m += p) {
        isPrime[m - segStart] = false;
      }
    }

    for (let i = 0; i < segLen; i++) {
      if (isPrime[i]) {
        primes.push(segStart + i);
      }
    }

    processed += segLen;
    const percent = Math.floor((processed / total) * 100);
    if (percent % 10 === 0 && percent > progress) {
      console.log(`Progress: ${percent}%`);
      progress = percent;
    }

    setTimeout(() => processChunk(offset + 1), 0);
  }

  processChunk(0);
}