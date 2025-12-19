const whosOnline = (friends) => {
  const online = friends
    .filter((f) => f.status === "online" && f.lastActivity <= 10)
    .map((f) => f.username);

  const offline = friends
    .filter((f) => f.status === "offline")
    .map((f) => f.username);
    
  const away = friends
    .filter((f) => f.status === "online" && f.lastActivity > 10)
    .map((f) => f.username);

  const result = {};
  if (online.length > 0) result.online = online;
  if (offline.length > 0) result.offline = offline;
  if (away.length > 0) result.away = away;
  return result;
};
