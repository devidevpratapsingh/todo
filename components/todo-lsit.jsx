// "use client";
// import React, { useEffect, useMemo } from "react";
// import { useTodos } from "@/hooks/use-create-todo";
// import { Card, CardContent } from "@/components/ui/card";
// import { Loader2, Trash2 } from "lucide-react";

// import { useTodoStore } from "@/store/todo-store";

// const TodoList = () => {
//   const { data, isLoading, error } = useTodos();

//   const {
//     todos,
//     setTodos,
//     toggleTodo,
//     deleteTodo,
//     filter,
//   } = useTodoStore();

//   // ✅ Sync API → Zustand (SAFE)
//   useEffect(() => {
//     if (data) {
//       setTodos(data);
//     }
//   }, [data]); // ❗ removed setTodos to avoid loop

//   // ✅ SAFE filtered todos (NO infinite loop)
//   const filteredTodos = useMemo(() => {
//     switch (filter) {
//       case "active":
//         return todos.filter((t) => !t.completed);
//       case "completed":
//         return todos.filter((t) => t.completed);
//       default:
//         return todos;
//     }
//   }, [todos, filter]);

//   // Loading
//   if (isLoading) {
//     return (
//       <Card>
//         <CardContent className="p-8 text-center">
//           <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
//           <p>Loading todos...</p>
//         </CardContent>
//       </Card>
//     );
//   }

//   // Error
//   if (error) {
//     return (
//       <Card>
//         <CardContent className="p-8 text-center">
//           <p>Error loading todos</p>
//         </CardContent>
//       </Card>
//     );
//   }

//   // Empty
//   if (!filteredTodos || filteredTodos.length === 0) {
//     return (
//       <Card>
//         <CardContent className="p-8 text-center">
//           <p>No todos yet 👀</p>
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       {filteredTodos.map((todo) => (
//         <Card key={todo._id}>
//           <CardContent className="p-4 flex justify-between items-start">

//             {/* LEFT */}
//             <div className="flex gap-3">
              
//               {/* Checkbox */}
//               <input
//                 type="checkbox"
//                 checked={todo.completed || false}
//                 onChange={() => toggleTodo(todo._id)}
//                 className="mt-1"
//               />

//               <div>
//                 {/* Title */}
//                 <h3
//                   className={`font-semibold text-lg ${
//                     todo.completed ? "line-through text-gray-400" : ""
//                   }`}
//                 >
//                   {todo.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="text-sm text-muted-foreground">
//                   {todo.description}
//                 </p>

//                 {/* Meta */}
//                 <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                  
//                   {/* Priority */}
//                   <span
//                     className={`px-2 py-0.5 rounded ${
//                       todo.priority === "high"
//                         ? "bg-red-100 text-red-600"
//                         : todo.priority === "medium"
//                         ? "bg-yellow-100 text-yellow-600"
//                         : "bg-green-100 text-green-600"
//                     }`}
//                   >
//                     {todo.priority}
//                   </span>

//                   {/* Created Date */}
//                   <span>
//                     📅 {new Date(todo.createdAt).toLocaleDateString()}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <button
//               onClick={() => deleteTodo(todo._id)}
//               className="text-gray-500 hover:text-red-500"
//             >
//               <Trash2 size={18} />
//             </button>
//           </CardContent>
//         </Card>
//       ))}
//     </div>
//   );
// };

// export default TodoList;


"use client";
import React, { useEffect, useMemo } from "react";
import { useTodos } from "@/hooks/use-create-todo";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Trash2 } from "lucide-react";

import { useTodoStore } from "@/store/todo-store";

import {
  deleteTodo as deleteTodoAPI,
  toggleTodo as toggleTodoAPI,
} from "@/actions/todo-actions";

const TodoList = () => {
  const { data, isLoading, error } = useTodos();

  const {
    todos,
    setTodos,
    toggleTodo,
    deleteTodo,
    filter,
  } = useTodoStore();

  // ✅ Sync API → Zustand
  useEffect(() => {
    if (data) {
      setTodos(data);
    }
  }, [data]);

  // ✅ Filtering (safe)
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // ✅ DELETE (API + UI)
  const handleDelete = async (id) => {
    deleteTodo(id); // instant UI update
    await deleteTodoAPI(id); // DB update
  };

  // ✅ TOGGLE (API + UI)
  const handleToggle = async (id) => {
    toggleTodo(id); // instant UI update
    await toggleTodoAPI(id); // DB update
  };

  // Loading
  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading todos...</p>
        </CardContent>
      </Card>
    );
  }

  // Error
  if (error) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p>Error loading todos</p>
        </CardContent>
      </Card>
    );
  }

  // Empty
  if (!filteredTodos || filteredTodos.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p>No todos yet 👀</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {filteredTodos.map((todo) => (
        <Card key={todo._id}>
          <CardContent className="p-4 flex justify-between items-start">

            {/* LEFT */}
            <div className="flex gap-3">
              
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={todo.completed || false}
                onChange={() => handleToggle(todo._id)}
                className="mt-1"
              />

              <div>
                {/* Title */}
                <h3
                  className={`font-semibold text-lg ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  {todo.description}
                </p>

                {/* Meta */}
                <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                  
                  {/* Priority */}
                  <span
                    className={`px-2 py-0.5 rounded ${
                      todo.priority === "high"
                        ? "bg-red-100 text-red-600"
                        : todo.priority === "medium"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {todo.priority}
                  </span>

                  {/* Date */}
                  <span>
                    📅 {new Date(todo.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <button
              onClick={() => handleDelete(todo._id)}
              className="text-gray-500 hover:text-red-500"
            >
              <Trash2 size={18} />
            </button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default TodoList;