"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
  useTodoStore,
  useActiveCount,
  useCompletedCount,
} from "@/store/todo-store";

const TodoFilter = () => {
  const { filter, setFilter } = useTodoStore();

  // ✅ get counts (reactive)
  const activeCount = useActiveCount();
  const completedCount = useCompletedCount();

  const filterList = [
    {
      key: "all",
      label: "All",
      count: activeCount + completedCount,
    },
    {
      key: "active",
      label: "Active",
      count: activeCount,
    },
    {
      key: "completed",
      label: "Completed",
      count: completedCount,
    },
  ];

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex gap-2">
          {filterList.map(({ key, label, count }) => (
            <Button
              key={key}
              variant={filter === key ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(key)}
              className="flex items-center gap-2"
            >
              {label}

              {/* ✅ count badge */}
              <span className="bg-gray-200 text-black rounded-full px-2 py-0.5 text-xs">
                {count}
              </span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TodoFilter;