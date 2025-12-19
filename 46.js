function strCount(obj) {
  let count = 0;

  for (const key in obj) {
    const val = obj[key];

    if (typeof val === "string") {
      count++;
    } else if (val && typeof val === "object") {
      count += strCount(val);
    }
    
  }

  return count;
}
