import { getTasks } from "../../../db/queries/select";
import { updateTask } from "../../../db/queries/update";
import { createTask } from "../../../db/queries/insert";

export async function GET() {
  try {
    const tasks = await getTasks();
    return Response.json(tasks);
  } catch (error) {
    return new Response(JSON.stringify({ error }), { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate incoming data
    if (!body.name || typeof body.name !== "string" || body.name.trim().length === 0) {
      return new Response(
        JSON.stringify({
          error: "Invalid task name. Name must be a non-empty string.",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
    
    if (typeof body.isDone !== "boolean") {
      return new Response(
        JSON.stringify({
          error: "Invalid isDone value. isDone must be a boolean.",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
    
    // Create task in database
    const result = await createTask({
      name: body.name.trim(),
      isDone: body.isDone,
    });
    
    return new Response(JSON.stringify(result[0]), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function PUT(request: Request) {
  // Endpoint for updating the checkbox
  try {
    const body = await request.json();
    // test if data is valid
    if (!body.id) {
      return new Response(
        JSON.stringify({
          error: "No task id",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
    // update DB
    await updateTask(body.id, body as { isDone: boolean });
    return new Response(
      JSON.stringify({
        message: "Data accepted!",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
