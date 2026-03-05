"use client";
import { useEffect, useState } from 'react';
import { Assignment } from '../../types/assignment';

export default function Home() {
  const [data, setData] = useState<Assignment | null>(null);

  useEffect(() => {
    // Use the full URL of your running Express server
    fetch('http://localhost:8080/api/assignment')
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div>
      <h1>Welcome to Next.js with TypeScript</h1>
      {data ? <p>Assignment Title: {data.title}</p> : <p>Loading...</p>}
      {data ? <p>Course: {data.course}</p> : null}
      {data ? <p>Due Date: {data.dueDate}</p> : null}
    </div>
    

  );
}

// import { FormEvent, useMemo, useState } from "react";

// type AssignmentStatus = "Not Started" | "In Progress" | "Done";

// type Assignment = {
// 	id: number;
// 	title: string;
// 	course: string;
// 	dueDate: string;
// 	status: AssignmentStatus;
// };

// const initialAssignments: Assignment[] = [
// 	{
// 		id: 1,
// 		title: "Database Design",
// 		course: "CS301",
// 		dueDate: "2026-03-20",
// 		status: "In Progress",
// 	},
// 	{
// 		id: 2,
// 		title: "Network Security Notes",
// 		course: "CS320",
// 		dueDate: "2026-03-12",
// 		status: "Not Started",
// 	},
// ];

// const emptyForm = {
// 	title: "",
// 	course: "",
// 	dueDate: "",
// 	status: "Not Started" as AssignmentStatus,
// };

// export default function AssignmentPage() {
// 	const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
// 	const [form, setForm] = useState(emptyForm);
// 	const [editingId, setEditingId] = useState<number | null>(null);

// 	const isEditing = editingId !== null;

// 	const nextId = useMemo(() => {
// 		if (assignments.length === 0) {
// 			return 1;
// 		}

// 		return Math.max(...assignments.map((assignment) => assignment.id)) + 1;
// 	}, [assignments]);

// 	const resetForm = () => {
// 		setForm(emptyForm);
// 		setEditingId(null);
// 	};

// 	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
// 		event.preventDefault();

// 		if (!form.title.trim() || !form.course.trim() || !form.dueDate) {
// 			return;
// 		}

// 		if (isEditing) {
// 			setAssignments((previousAssignments) =>
// 				previousAssignments.map((assignment) =>
// 					assignment.id === editingId
// 						? {
// 								...assignment,
// 								title: form.title.trim(),
// 								course: form.course.trim(),
// 								dueDate: form.dueDate,
// 								status: form.status,
// 							}
// 						: assignment,
// 				),
// 			);
// 			resetForm();
// 			return;
// 		}

// 		const newAssignment: Assignment = {
// 			id: nextId,
// 			title: form.title.trim(),
// 			course: form.course.trim(),
// 			dueDate: form.dueDate,
// 			status: form.status,
// 		};

// 		setAssignments((previousAssignments) => [newAssignment, ...previousAssignments]);
// 		resetForm();
// 	};

// 	const handleEdit = (assignment: Assignment) => {
// 		setEditingId(assignment.id);
// 		setForm({
// 			title: assignment.title,
// 			course: assignment.course,
// 			dueDate: assignment.dueDate,
// 			status: assignment.status,
// 		});
// 	};

// 	const handleDelete = (id: number) => {
// 		setAssignments((previousAssignments) =>
// 			previousAssignments.filter((assignment) => assignment.id !== id),
// 		);

// 		if (editingId === id) {
// 			resetForm();
// 		}
// 	};

// 	return (
// 		<main className="mx-auto max-w-4xl px-4 py-10">
// 			<h1 className="text-3xl font-bold">Assignment CRUD</h1>
// 			<p className="mt-2 text-sm opacity-80">Create, update, and delete assignment entries.</p>

// 			<section className="mt-8 rounded-lg border p-5">
// 				<h2 className="text-lg font-semibold">{isEditing ? "Edit Assignment" : "Add Assignment"}</h2>

// 				<form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
// 					<label className="flex flex-col gap-1">
// 						<span className="text-sm">Title</span>
// 						<input
// 							value={form.title}
// 							onChange={(event) => setForm((previous) => ({ ...previous, title: event.target.value }))}
// 							placeholder="Enter assignment title"
// 							className="rounded border px-3 py-2"
// 							required
// 						/>
// 					</label>

// 					<label className="flex flex-col gap-1">
// 						<span className="text-sm">Course</span>
// 						<input
// 							value={form.course}
// 							onChange={(event) => setForm((previous) => ({ ...previous, course: event.target.value }))}
// 							placeholder="Enter course code"
// 							className="rounded border px-3 py-2"
// 							required
// 						/>
// 					</label>

// 					<label className="flex flex-col gap-1">
// 						<span className="text-sm">Due Date</span>
// 						<input
// 							type="date"
// 							value={form.dueDate}
// 							onChange={(event) =>
// 								setForm((previous) => ({ ...previous, dueDate: event.target.value }))
// 							}
// 							className="rounded border px-3 py-2"
// 							required
// 						/>
// 					</label>

// 					<label className="flex flex-col gap-1">
// 						<span className="text-sm">Status</span>
// 						<select
// 							value={form.status}
// 							onChange={(event) =>
// 								setForm((previous) => ({
// 									...previous,
// 									status: event.target.value as AssignmentStatus,
// 								}))
// 							}
// 							className="rounded border px-3 py-2"
// 						>
// 							<option value="Not Started">Not Started</option>
// 							<option value="In Progress">In Progress</option>
// 							<option value="Done">Done</option>
// 						</select>
// 					</label>

// 					<div className="flex items-end gap-2 md:col-span-2">
// 						<button type="submit" className="rounded border px-4 py-2 font-medium">
// 							{isEditing ? "Update Assignment" : "Add Assignment"}
// 						</button>

// 						{isEditing && (
// 							<button type="button" onClick={resetForm} className="rounded border px-4 py-2">
// 								Cancel
// 							</button>
// 						)}
// 					</div>
// 				</form>
// 			</section>

// 			<section className="mt-8 rounded-lg border p-5">
// 				<h2 className="text-lg font-semibold">Assignment List</h2>

// 				{assignments.length === 0 ? (
// 					<p className="mt-3 text-sm opacity-80">No assignments found.</p>
// 				) : (
// 					<div className="mt-4 overflow-x-auto">
// 						<table className="w-full border-collapse text-left">
// 							<thead>
// 								<tr className="border-b">
// 									<th className="px-3 py-2">Title</th>
// 									<th className="px-3 py-2">Course</th>
// 									<th className="px-3 py-2">Due Date</th>
// 									<th className="px-3 py-2">Status</th>
// 									<th className="px-3 py-2">Actions</th>
// 								</tr>
// 							</thead>
// 							<tbody>
// 								{assignments.map((assignment) => (
// 									<tr key={assignment.id} className="border-b">
// 										<td className="px-3 py-2">{assignment.title}</td>
// 										<td className="px-3 py-2">{assignment.course}</td>
// 										<td className="px-3 py-2">{assignment.dueDate}</td>
// 										<td className="px-3 py-2">{assignment.status}</td>
// 										<td className="px-3 py-2">
// 											<div className="flex gap-2">
// 												<button
// 													type="button"
// 													onClick={() => handleEdit(assignment)}
// 													className="rounded border px-3 py-1 text-sm"
// 												>
// 													Edit
// 												</button>
// 												<button
// 													type="button"
// 													onClick={() => handleDelete(assignment.id)}
// 													className="rounded border px-3 py-1 text-sm"
// 												>
// 													Delete
// 												</button>
// 											</div>
// 										</td>
// 									</tr>
// 								))}
// 							</tbody>
// 						</table>
// 					</div>
// 				)}
// 			</section>
// 		</main>
// 	);
// }
