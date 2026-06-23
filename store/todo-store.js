// // import { create } from "zustand";
// // import { devtools } from "zustand/middleware";

// // export const useTodoStore = create(
// //   devtools(
// //     (set, get) => ({
// //       todos: [],
// //       filter: "all",
// //       isLoading: false,

// //       setTodos: (todos) => set({ todos }),

// //       addTodo: (todo) =>
// //         set((state) => ({
// //           todos: [todo, ...state.todos],
// //         })),

// //       setFilter: (filter) => set({ filter }),

// //       setLoading: (isLoading) => set({ isLoading }),

// //       filteredTodos: () => {
// //         const { todos, filter } = get();

// //         switch (filter) {
// //           case "active":
// //             return todos.filter((todo) => !todo.completed);
// //           case "completed":
// //             return todos.filter((todo) => todo.completed);
// //           default:
// //             return todos;
// //         }
// //       },

// //       completedCount: () =>
// //         get().todos.filter((todo) => todo.completed).length,

// //       activeCount: () =>
// //         get().todos.filter((todo) => !todo.completed).length,
// //     }),
// //     { name: "todostore" }
// //   )
// // );


// import { create } from "zustand";
// import { devtools } from "zustand/middleware";

// export const useTodoStore = create(
//   devtools(
//     (set) => ({
//       todos: [],
//       filter: "all",
//       isLoading: false,

//       setTodos: (todos) => set({ todos }),

//       addTodo: (todo) =>
//         set((state) => ({
//           todos: [todo, ...state.todos],
//         })),

//       setFilter: (filter) => set({ filter }),

//       setLoading: (isLoading) => set({ isLoading }),
//     }),
//     { name: "todo-store" }
//   )
// );

// // ✅ filtered todos
// export const useFilteredTodos = () =>
//   useTodoStore((state) => {
//     switch (state.filter) {
//       case "active":
//         return state.todos.filter((todo) => !todo.completed);
//       case "completed":
//         return state.todos.filter((todo) => todo.completed);
//       default:
//         return state.todos;
//     }
//   });

// // ✅ active count
// export const useActiveCount = () =>
//   useTodoStore(
//     (state) => state.todos.filter((todo) => !todo.completed).length
//   );

// // ✅ completed count
// export const useCompletedCount = () =>
//   useTodoStore(
//     (state) => state.todos.filter((todo) => todo.completed).length
//   );


import { create } from "zustand";
import { devtools } from "zustand/middleware";

export const useTodoStore = create(
  devtools(
    (set) => ({
      todos: [],
      filter: "all",
      isLoading: false,

      // ---------------- SETTERS ----------------
      setTodos: (todos) => set({ todos }),

      addTodo: (todo) =>
        set((state) => ({
          todos: [
            { ...todo, completed: false }, // ✅ ensure completed exists
            ...state.todos,
          ],
        })),

      setFilter: (filter) => set({ filter }),

      setLoading: (isLoading) => set({ isLoading }),

      // ---------------- NEW ACTIONS ----------------

      // ✅ toggle complete
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo._id === id
              ? { ...todo, completed: !todo.completed }
              : todo
          ),
        })),

      // ✅ delete todo
      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo._id !== id),
        })),
    }),
    { name: "todo-store" }
  )
);

// ✅ filtered todos
export const useFilteredTodos = () =>
  useTodoStore((state) => {
    switch (state.filter) {
      case "active":
        return state.todos.filter((todo) => !todo.completed);
      case "completed":
        return state.todos.filter((todo) => todo.completed);
      default:
        return state.todos;
    }
  });

// ✅ counts
export const useActiveCount = () =>
  useTodoStore(
    (state) => state.todos.filter((todo) => !todo.completed).length
  );

export const useCompletedCount = () =>
  useTodoStore(
    (state) => state.todos.filter((todo) => todo.completed).length
  );