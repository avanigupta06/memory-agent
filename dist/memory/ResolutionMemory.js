"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResolutionMemory = void 0;
class ResolutionMemory {
    static reinforce(memory, approved) {
        let newConfidence = memory.confidence;
        if (approved) {
            newConfidence = Math.min(0.95, memory.confidence + 0.1);
        }
        else {
            newConfidence = Math.max(0.1, memory.confidence - 0.2);
        }
        return {
            ...memory,
            confidence: newConfidence,
            lastUpdated: new Date().toISOString()
        };
    }
}
exports.ResolutionMemory = ResolutionMemory;
