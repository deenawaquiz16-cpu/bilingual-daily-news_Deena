import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const notionToken = process.env.NOTION_API_TOKEN;
const databaseId =
  process.env.NOTION_STUDENTS_DATABASE_ID ?? '1abd37d6-6630-8071-bfe1-e37d1d155035';

if (!notionToken) {
  console.error('Missing NOTION_API_TOKEN.');
  process.exit(1);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputPath = path.resolve(__dirname, '../public/students.json');

function readPlainText(property) {
  if (!property) return '';

  if (property.type === 'title') {
    return property.title.map((item) => item.plain_text).join('').trim();
  }

  if (property.type === 'rich_text') {
    return property.rich_text.map((item) => item.plain_text).join('').trim();
  }

  if (property.type === 'select') {
    return property.select?.name?.trim() ?? '';
  }

  return '';
}

function normalizeStudent(page) {
  const fullName = readPlainText(page.properties['Full Name']);
  const grade = readPlainText(page.properties.Grade);
  const status = readPlainText(page.properties.Status);

  if (!fullName) {
    return null;
  }

  return {
    id: page.id,
    fullName,
    grade,
    status,
  };
}

async function fetchStudents() {
  const students = [];
  let nextCursor;
  const includedStatuses = new Set(['Active', 'Registered', 'Pending']);

  do {
    const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${notionToken}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        page_size: 100,
        start_cursor: nextCursor,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Notion request failed: ${response.status} ${errorText}`);
    }

    const payload = await response.json();

    for (const page of payload.results) {
      const student = normalizeStudent(page);
      if (student && includedStatuses.has(student.status)) {
        students.push(student);
      }
    }

    nextCursor = payload.has_more ? payload.next_cursor : undefined;
  } while (nextCursor);

  return students.sort((left, right) => left.fullName.localeCompare(right.fullName));
}

const students = await fetchStudents();

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(students, null, 2)}\n`, 'utf8');

console.log(`Synced ${students.length} students to ${outputPath}`);
