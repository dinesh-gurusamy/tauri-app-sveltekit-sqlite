<script lang="ts">
  import { onMount } from "svelte";
  import { getTodos, addTodo, deleteTodo, type Todo } from "./lib/db";

  let todos: Todo[] = [];
  let newTodo = "";

  async function loadTodos() {
    todos = await getTodos();
  }

  async function addNewTodo() {
    if (!newTodo.trim()) return;
    await addTodo(newTodo);
    newTodo = "";
    await loadTodos();
  }

  async function removeTodo(id: number) {
    await deleteTodo(id);
    await loadTodos();
  }

  onMount(loadTodos);
</script>

<div class="p-6 max-w-lg mx-auto">
  <h1 class="text-3xl font-bold mb-4 text-center">📝 Todo App</h1>

  <div class="flex gap-2">
    <input
      bind:value={newTodo}
      placeholder="Add a todo..."
      class="border px-3 py-2 rounded w-full"
    />
    <button on:click={addNewTodo} class="bg-blue-600 text-white px-4 py-2 rounded">
      Add
    </button>
  </div>

  <ul class="mt-4 space-y-2">
    {#each todos as todo (todo.id)}
      <li class="flex justify-between items-center p-2 border rounded">
        <span>{todo.text}</span>
        <button
          class="bg-red-600 text-white px-3 py-1 rounded"
          on:click={() => removeTodo(todo.id)}
        >
          Delete
        </button>
      </li>
    {/each}
  </ul>
</div>
