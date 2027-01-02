registerProcessor('onda', class extends AudioWorkletProcessor { process(e) { const c = e[0][0]; if (c) this.port.postMessage(c.slice(0)); return true; } });
