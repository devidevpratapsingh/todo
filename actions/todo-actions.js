// "use server";

// import { revalidatePath } from "next/cache";
// import connectDB from "@/lib/db";
// import Todo from "@/model/todo";
// import { createTodoSchema } from "@/validations/todo";
// import { success } from "zod";

// export async function createTodo(data) {
//   try {
//     const validatedData = createTodoSchema.parse(data);

//     await connectDB();

//     const newTodo = await Todo.create(validatedData);

//     revalidatePath("/");

//     return {
//       success: true,
//       data: JSON.parse(JSON.stringify(newTodo)), // convert to plain object
//     };
//   } catch (error) {
//     console.error("Error creating todo:", error);

//     return {
//       success: false,
//       error: error instanceof Error ? error.message : "Failed to create todo",
//     };
//   }
// }
// export async function getTodos() {
//   try {
//     await connectDB();

//     const todos = await Todo.find({})
//       .sort({ createdAt: -1 })
//       .lean();

//     return {
//       success: true,
//       data: JSON.parse(JSON.stringify(todos)),
//     };
//   } catch (error) {
//     console.error("Error fetching todos:", error);

//     return {
//       success: false,
//       error: "Failed to fetch todos",
//     };
//   }
// }

"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import Todo from "@/model/todo";
import { createTodoSchema } from "@/validations/todo";

/* ---------------- CREATE ---------------- */
export async function createTodo(data) {
  try {
    const validatedData = createTodoSchema.parse(data);

    await connectDB();

    const newTodo = await Todo.create(validatedData);

    revalidatePath("/");

    return {
      success: true,
      data: JSON.parse(JSON.stringify(newTodo)),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create todo",
    };
  }
}

/* ---------------- GET ---------------- */
export async function getTodos() {
  try {
    await connectDB();

    const todos = await Todo.find({})
      .sort({ createdAt: -1 })
      .lean();

    return {
      success: true,
      data: JSON.parse(JSON.stringify(todos)),
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to fetch todos",
    };
  }
}

/* ---------------- DELETE ---------------- */
export async function deleteTodo(id) {
  try {
    await connectDB();

    await Todo.findByIdAndDelete(id);

    revalidatePath("/");

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: "Failed to delete todo",
    };
  }
}

/* ---------------- TOGGLE ---------------- */
export async function toggleTodo(id) {
  try {
    await connectDB();

    const todo = await Todo.findById(id);

    if (!todo) {
      return { success: false, error: "Todo not found" };
    }

    todo.completed = !todo.completed;
    await todo.save();

    revalidatePath("/");

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: "Failed to toggle todo",
    };
  }
}