import { createTodo, getTodos } from "@/actions/todo-actions";
import { useTodoStore } from "@/store/todo-store";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const todoKeys = {
  all: ["todos"],
  lists: () => [...todoKeys.all, "list"],
};

export function useCreateTodo() {
  const queryClient = useQueryClient();
  const addTodo = useTodoStore((state) => state.addTodo);

  return useMutation({
    mutationFn: (data) => createTodo(data),

    onSuccess: (result) => {
      if (result?.success) {
        addTodo(result.data);

        queryClient.invalidateQueries({
          queryKey: todoKeys.lists(),
        });
      }
    },
  });
}

export function useTodos() {
  const setTodos = useTodoStore((state) => state.setTodos);

  return useQuery({
    queryKey: todoKeys.lists(),

    queryFn: async () => {
      const result = await getTodos();

      if (!result?.success) {
        throw new Error(result?.error || "Failed to fetch todos");
      }

      return result.data;
    },

    onSuccess: (data) => {
      setTodos(data); 
    },
  });
}