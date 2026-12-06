window.buildWordFinderSearch = function buildWordFinderSearch(groups, wholeWord) {
  const entries = [];
  groups.forEach(group => {
    (group.keywords || '').split(/[\n,]+/).map(word => word.trim()).filter(Boolean).forEach(keyword => {
      entries.push({
        keyword,
        lower: keyword.toLowerCase(),
        groupId: group.id,
        groupName: group.name || 'Unnamed Group',
        color: group.color
      });
    });
  });
  entries.sort((a, b) => b.keyword.length - a.keyword.length);
  const entryByLower = new Map();
  entries.forEach(entry => {
    if (!entryByLower.has(entry.lower)) entryByLower.set(entry.lower, entry);
  });
  if (!entries.length) return { entries, entryByLower, regex: null };
  const body = entries.map(entry => entry.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return { entries, entryByLower, regex: new RegExp(wholeWord ? `\\b(?:${body})\\b` : `(?:${body})`, 'gi') };
};
