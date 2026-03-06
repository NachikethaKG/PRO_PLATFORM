export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateProjectKeyPrefix(projectName: string): string {
  // Take first letter of each word, uppercase
  return projectName
    .split(' ')
    .map((word) => word[0]?.toUpperCase())
    .join('')
    .slice(0, 5) // Limit to 5 characters
    .toUpperCase();
}

export function generateIssueKey(prefix: string, number: number): string {
  return `${prefix}-${number}`;
}
