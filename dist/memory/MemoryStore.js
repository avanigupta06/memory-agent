"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryStore = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
class MemoryStore {
    constructor() {
        this.filePath = path_1.default.join(__dirname, "../../data/memory.json");
        if (!fs_1.default.existsSync(this.filePath)) {
            fs_1.default.writeFileSync(this.filePath, JSON.stringify([], null, 2));
        }
    }
    loadAll() {
        const raw = fs_1.default.readFileSync(this.filePath, "utf-8");
        return JSON.parse(raw);
    }
    saveAll(memories) {
        fs_1.default.writeFileSync(this.filePath, JSON.stringify(memories, null, 2));
    }
    add(memory) {
        const memories = this.loadAll();
        memories.push(memory);
        this.saveAll(memories);
    }
    update(updatedMemory) {
        const memories = this.loadAll().map((m) => m.id === updatedMemory.id ? updatedMemory : m);
        this.saveAll(memories);
    }
}
exports.MemoryStore = MemoryStore;
