import fs from "fs";
import path from "path";
import { Memory } from "../models/Memory";

export class MemoryStore {
  private filePath: string;

  constructor() {
    this.filePath = path.join(__dirname, "../../data/memory.json");

    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2));
    }
  }

  loadAll(): Memory[] {
    const raw = fs.readFileSync(this.filePath, "utf-8");
    return JSON.parse(raw) as Memory[];
  }

  saveAll(memories: Memory[]): void {
    fs.writeFileSync(this.filePath, JSON.stringify(memories, null, 2));
  }

  add(memory: Memory): void {
    const memories = this.loadAll();
    memories.push(memory);
    this.saveAll(memories);
  }

  update(updatedMemory: Memory): void {
    const memories = this.loadAll().map((m) =>
      m.id === updatedMemory.id ? updatedMemory : m
    );
    this.saveAll(memories);
  }
}
