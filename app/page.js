import TodoFilter from "@/components/todo-filter";
import TodoForm from "@/components/todo-form";
import TodoList from "@/components/todo-lsit";
import { Button } from "@/components/ui/button";
import connectDB from "@/lib/db";
import { connect } from "mongoose";
import Image from "next/image";

export default async function Home() {
  // const conn = await connectDB()
  // console.log(conn)
  await connectDB();
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <header className="text-center mb-8">
   
    <Image
      src="/logo2.png"
      alt="Todo App Logo"
      width={240}
      height={240}
      className="object-contain"
      priority
    />
          {/* <p className=" text-muted-foreground">Built with Next.js ,Zustand</p> */}
        </header>
        <main>
          <TodoForm />
          <TodoFilter />
          <TodoList />

        </main>
      </div>
      <footer className=" mt-12 text-center text-center text-sm text-muted-foreground">
        <p>This app domonstrates CRUD operation with modern REact Patterns</p>
      </footer>
    </div>
  );
}
