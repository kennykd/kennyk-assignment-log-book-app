import { NextResponse } from 'next/server';
import { Assignment } from '../../../types/assignment';
import assignmentData from '../../../data/assignment.js';

export const assignments: Assignment[] = assignmentData as Assignment[];
const allowedStatuses: Assignment['status'][] = ['Create', 'On Process', 'Submitted'];

function isValidDateString(value: string) {
  return !Number.isNaN(Date.parse(value));
}

export async function GET() {
  try {
    return NextResponse.json(
      { message: 'Assignments retrieved successfully', assignments },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ message: 'Error retrieving assignments', error }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    let assignment: Partial<Assignment>;

    try {
      assignment = (await request.json()) as Partial<Assignment>;
    } catch {
      return NextResponse.json({ message: 'Invalid JSON body' }, { status: 400 });
    }

    if (!assignment.title || !assignment.dueDate || !assignment.status) {
      return NextResponse.json(
        { message: 'Missing required fields: title, dueDate, status' },
        { status: 400 },
      );
    }

    if (!allowedStatuses.includes(assignment.status)) {
      return NextResponse.json({ message: 'Invalid status value' }, { status: 400 });
    }

    if (!isValidDateString(assignment.dueDate)) {
      return NextResponse.json({ message: 'Invalid dueDate value' }, { status: 400 });
    }

    if (assignment.date && !isValidDateString(assignment.date)) {
      return NextResponse.json({ message: 'Invalid date value' }, { status: 400 });
    }

    const newAssignment: Assignment = {
      id: assignments.length > 0 ? Math.max(...assignments.map((item) => item.id)) + 1 : 1,
      title: assignment.title,
      date: assignment.date ?? new Date().toISOString(),
      description: assignment.description ?? '',
      dueDate: assignment.dueDate,
      status: assignment.status,
    };

    assignments.push(newAssignment);

    return NextResponse.json(
      { message: 'Assignment created successfully', assignment: newAssignment },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ message: 'Error creating assignment', error }, { status: 500 });
  }
}