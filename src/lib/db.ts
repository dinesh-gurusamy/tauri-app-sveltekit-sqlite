import Database from "@tauri-apps/plugin-sql";

let db: Database | null = null;

export interface Todo {
  id: number;
  text: string;
}

export async function getDB() {
  if (!db) db = await Database.load("sqlite:todos.db");
  return db;
}

export async function getTodos(): Promise<Todo[]> {
  const db = await getDB();
  return db.select<Todo[]>("SELECT * FROM todos");
}

export async function addTodo(text: string) {
  const db = await getDB();
  await db.execute("INSERT INTO todos (text) VALUES (?)", [text]);
}

export async function deleteTodo(id: number) {
  const db = await getDB();
  await db.execute("DELETE FROM todos WHERE id = ?", [id]);
}
