import { NextResponse } from 'next/server';

const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Assignment Log Book API',
    version: '1.0.0',
    description:
      'Simple CRUD API for assignments. Test cases are included inside each endpoint description and examples in Swagger UI.',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Local development server',
    },
  ],
  tags: [{ name: 'Assignment' }],
  components: {
    schemas: {
      Assignment: {
        type: 'object',
        required: ['id', 'title', 'date', 'description', 'dueDate', 'status'],
        properties: {
          id: { type: 'integer', example: 1 },
          title: { type: 'string', example: 'Database Design Task' },
          date: { type: 'string', format: 'date-time', example: '2026-03-05T10:00:00.000Z' },
          description: { type: 'string', example: 'Create ERD and schema draft' },
          dueDate: { type: 'string', format: 'date', example: '2026-03-20' },
          status: {
            type: 'string',
            enum: ['Create', 'On Process', 'Submitted'],
            example: 'Create',
          },
        },
      },
      AssignmentCreateInput: {
        type: 'object',
        required: ['title', 'dueDate', 'status'],
        properties: {
          title: { type: 'string', example: 'Database Design Task' },
          date: { type: 'string', format: 'date-time', example: '2026-03-05T10:00:00.000Z' },
          description: { type: 'string', example: 'Create ERD and schema draft' },
          dueDate: { type: 'string', format: 'date', example: '2026-03-20' },
          status: {
            type: 'string',
            enum: ['Create', 'On Process', 'Submitted'],
            example: 'Create',
          },
        },
      },
      AssignmentPatchInput: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          date: { type: 'string', format: 'date-time' },
          description: { type: 'string' },
          dueDate: { type: 'string', format: 'date' },
          status: {
            type: 'string',
            enum: ['Create', 'On Process', 'Submitted'],
          },
        },
      },
      MessageResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
      },
      AssignmentsListResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
          assignments: {
            type: 'array',
            items: { $ref: '#/components/schemas/Assignment' },
          },
        },
      },
      AssignmentResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
          assignment: { $ref: '#/components/schemas/Assignment' },
        },
      },
    },
  },
  paths: {
    '/api/assignment': {
      get: {
        tags: ['Assignment'],
        summary: 'Get all assignments',
        description:
          'Test Case: TC-01\\n- Call this endpoint to verify list retrieval and response structure.',
        responses: {
          '200': {
            description: 'Assignments retrieved successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AssignmentsListResponse' },
                examples: {
                  emptyList: {
                    summary: 'TC-01 empty list',
                    value: {
                      message: 'Assignments retrieved successfully',
                      assignments: [],
                    },
                  },
                  withData: {
                    summary: 'TC-01 list with data',
                    value: {
                      message: 'Assignments retrieved successfully',
                      assignments: [
                        {
                          id: 1,
                          title: 'Math Homework',
                          date: '2026-03-05T10:00:00.000Z',
                          description: 'Chapter 1 exercises',
                          dueDate: '2026-03-10',
                          status: 'Create',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Assignment'],
        summary: 'Create assignment',
        description:
          'Test Cases: TC-02, TC-03, TC-04, TC-05, TC-06\\n- Use request examples below to validate success and missing-field errors.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AssignmentCreateInput' },
              examples: {
                tc02_minimumRequired: {
                  summary: 'TC-02 create with required fields',
                  value: {
                    title: 'Math Homework',
                    dueDate: '2026-03-10',
                    status: 'Create',
                  },
                },
                tc03_withOptionalFields: {
                  summary: 'TC-03 create with optional fields',
                  value: {
                    title: 'Physics Lab',
                    dueDate: '2026-03-15',
                    status: 'On Process',
                    description: 'Lab report',
                    date: '2026-03-06T08:00:00.000Z',
                  },
                },
                tc04_missingTitle: {
                  summary: 'TC-04 missing title',
                  value: {
                    dueDate: '2026-03-15',
                    status: 'Create',
                  },
                },
                tc05_missingDueDate: {
                  summary: 'TC-05 missing dueDate',
                  value: {
                    title: 'No Due Date',
                    status: 'Create',
                  },
                },
                tc06_missingStatus: {
                  summary: 'TC-06 missing status',
                  value: {
                    title: 'No Status',
                    dueDate: '2026-03-15',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Assignment created successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AssignmentResponse' },
                examples: {
                  created: {
                    summary: 'Successful create',
                    value: {
                      message: 'Assignment created successfully',
                      assignment: {
                        id: 1,
                        title: 'Math Homework',
                        date: '2026-03-05T10:00:00.000Z',
                        description: '',
                        dueDate: '2026-03-10',
                        status: 'Create',
                      },
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Missing required fields',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MessageResponse' },
                examples: {
                  missingRequired: {
                    summary: 'Missing required fields error',
                    value: {
                      message: 'Missing required fields: title, dueDate, status',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/assignment/{id}': {
      patch: {
        tags: ['Assignment'],
        summary: 'Update assignment by id',
        description:
          'Test Cases: TC-07, TC-08, TC-09, TC-10\\n- Use id=1 for success and id=9999 or id=abc for error scenarios.',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' },
            example: 1,
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AssignmentPatchInput' },
              examples: {
                tc07_updateStatus: {
                  summary: 'TC-07 update status only',
                  value: {
                    status: 'Submitted',
                  },
                },
                tc08_updateTitleDescription: {
                  summary: 'TC-08 update title and description',
                  value: {
                    title: 'Updated Title',
                    description: 'Updated description',
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Assignment updated successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AssignmentResponse' },
                examples: {
                  updated: {
                    summary: 'Update success',
                    value: {
                      message: 'Assignment updated successfully',
                      assignment: {
                        id: 1,
                        title: 'Updated Title',
                        date: '2026-03-05T10:00:00.000Z',
                        description: 'Updated description',
                        dueDate: '2026-03-10',
                        status: 'Submitted',
                      },
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Invalid assignment id',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MessageResponse' },
                examples: {
                  invalidId: {
                    summary: 'TC-10 invalid id',
                    value: {
                      message: 'Invalid assignment id',
                    },
                  },
                },
              },
            },
          },
          '404': {
            description: 'Assignment not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MessageResponse' },
                examples: {
                  notFound: {
                    summary: 'TC-09 assignment not found',
                    value: {
                      message: 'Assignment not found',
                    },
                  },
                },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Assignment'],
        summary: 'Delete assignment by id',
        description:
          'Test Cases: TC-11, TC-12\\n- Delete an existing id for success, then repeat same id to validate not-found behavior.',
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: { type: 'integer' },
            example: 1,
          },
        ],
        responses: {
          '200': {
            description: 'Assignment deleted successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MessageResponse' },
                examples: {
                  deleted: {
                    summary: 'TC-11 delete success',
                    value: {
                      message: 'Assignment deleted successfully',
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Invalid assignment id',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MessageResponse' },
                examples: {
                  invalidId: {
                    summary: 'Invalid id',
                    value: {
                      message: 'Invalid assignment id',
                    },
                  },
                },
              },
            },
          },
          '404': {
            description: 'Assignment not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MessageResponse' },
                examples: {
                  notFound: {
                    summary: 'TC-12 already deleted or unknown id',
                    value: {
                      message: 'Assignment not found',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
} as const;

export async function GET() {
  return NextResponse.json(openApiDocument, { status: 200 });
}
