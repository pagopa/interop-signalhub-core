const getDateParts = (date: Date): { day: string; timestamp: string } => {
  const pad = (value: number): string => String(value).padStart(2, "0");
  const day = `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(
    date.getUTCDate()
  )}`;
  const time = `${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(
    date.getUTCSeconds()
  )}`;
  return { day, timestamp: `${day}_${time}` };
};

export function arrayToNdjson(array: unknown[]): string {
  return array.map((item) => JSON.stringify(item)).join("\n") + "\n";
}

export function getCountBucketKey(date: Date): string {
  const { day, timestamp } = getDateParts(date);
  return `count/signal/${day}/${timestamp}.json`;
}

export function getNdjsonBucketKey(
  date: Date,
  runId: string,
  fileNumber: number
): string {
  const { day, timestamp } = getDateParts(date);
  const counter = String(fileNumber).padStart(8, "0");
  return `data/signal/${day}/${timestamp}_${runId}_${counter}.ndjson`;
}
