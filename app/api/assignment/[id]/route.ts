import { NextResponse } from 'next/server';
import { Assignment } from '../../../../types/assignment';
import { assignments } from '../route';

const allowedStatuses: Assignment['status'][] = ['Create', 'On Process', 'Submitted'];

function isValidDateString(value: string) {
  return !Number.isNaN(Date.parse(value));
}

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function DELETE(_: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const assignmentId = Number(id);

    if (Number.isNaN(assignmentId) || !Number.isInteger(assignmentId) || Number(assignmentId) < 1) {
      return NextResponse.json({ message: 'Invalid assignment id' }, { status: 400 });
    }

    const index = assignments.findIndex((assignment) => assignment.id === assignmentId);

    if (index === -1) {
      return NextResponse.json({ message: 'Assignment not found' }, { status: 404 });
    }

    assignments.splice(index, 1);

    return NextResponse.json({ message: 'Assignment deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Error deleting assignment', error }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const assignmentId = Number(id);

    if (Number.isNaN(assignmentId) || !Number.isInteger(assignmentId) || assignmentId < 1) {
      return NextResponse.json({ message: 'Invalid assignment id' }, { status: 400 });
    }

    const index = assignments.findIndex((assignment) => assignment.id === assignmentId);

    if (index === -1) {
      return NextResponse.json({ message: 'Assignment not found' }, { status: 404 });
    }

    let assignment: Partial<Assignment>;

    try {
      assignment = (await request.json()) as Partial<Assignment>;
    } catch {
      return NextResponse.json({ message: 'Invalid JSON body' }, { status: 400 });
    }

    if (Object.keys(assignment).length === 0) {
      return NextResponse.json({ message: 'No fields provided for update' }, { status: 400 });
    }

    if (assignment.status && !allowedStatuses.includes(assignment.status)) {
      return NextResponse.json({ message: 'Invalid status value' }, { status: 400 });
    }

    if (assignment.dueDate && !isValidDateString(assignment.dueDate)) {
      return NextResponse.json({ message: 'Invalid dueDate value' }, { status: 400 });
    }

    if (assignment.date && !isValidDateString(assignment.date)) {
      return NextResponse.json({ message: 'Invalid date value' }, { status: 400 });
    }

    assignments[index] = {
      ...assignments[index],
      ...assignment,
      id: assignments[index].id,
    };

    return NextResponse.json(
      { message: 'Assignment updated successfully', assignment: assignments[index] },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ message: 'Error updating assignment', error }, { status: 500 });
  }
}