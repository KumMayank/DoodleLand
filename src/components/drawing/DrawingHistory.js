// Snapshot-based DrawingHistory helper for ImageData undo/redo

export class DrawingHistory {
  constructor(maxSnapshots = 30) {
    this.maxSnapshots = maxSnapshots;
    this.snapshots = [];
    this.index = -1;
  }

  reset(initialImageData = null) {
    this.snapshots = initialImageData ? [initialImageData] : [];
    this.index = initialImageData ? 0 : -1;
  }

  push(imageData) {
    if (!imageData) return;
    this.snapshots = this.snapshots.slice(0, this.index + 1);
    this.snapshots.push(imageData);
    if (this.snapshots.length > this.maxSnapshots) {
      this.snapshots.shift();
    }
    this.index = this.snapshots.length - 1;
  }

  canUndo() {
    return this.index > 0;
  }

  canRedo() {
    return this.index >= 0 && this.index < this.snapshots.length - 1;
  }

  undo() {
    if (!this.canUndo()) return null;
    this.index -= 1;
    return this.snapshots[this.index];
  }

  redo() {
    if (!this.canRedo()) return null;
    this.index += 1;
    return this.snapshots[this.index];
  }
}
