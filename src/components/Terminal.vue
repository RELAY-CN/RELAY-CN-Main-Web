<template>
  <div class="container-fluid h-100 d-flex align-items-center justify-content-center">
    <div class="card w-100 h-100">
      <div class="card-header bg-dark text-white">Server Console</div>
      <div class="card-body p-0 bg-dark">
        <div id="terminal" class="h-100 w-100"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css'

export default {
  name: 'TerminalComponent',
  data() {
    return {
      inputBuffer: '', // 缓存用户输入的数据
      socket: null,
      terminal: new Terminal({
        cursorBlink: true,
        fontSize: 14,
        theme: {
          background: '#1e1e1e',
          foreground: '#c5c8c6',
        },
      }),
    }
  },
  mounted() {
    this.socket = new WebSocket('ws://localhost:56601/terminal');
    this.terminal.open(this.$el.querySelector('#terminal'));
    const fitAddon = new FitAddon();
    this.terminal.loadAddon(fitAddon);
    fitAddon.fit();
    this.terminal.writeln('\x1b[1;1;32mwellcom to web terminal!\x1b[0m')
    this.terminal.writeln('> ')

    this.terminal.onData(data => {
      if (data === '\r') { // 检测回车键
        this.clearTerminal()
        this.sendData('Enter')
      } else if (data === '\t') { // 检测Tab键
        this.clearTerminal()
        this.sendData('Tab')
      } else if (data === '\u007f') { // 检测Backspace键
        if (this.inputBuffer.length > 0) {
          this.inputBuffer = this.inputBuffer.slice(0, -1); // 删除缓冲区中的最后一个字符
        }
        //this.terminal.write('\b \b'); // 删除终端中的最后一个字符
        this.socket.send(JSON.stringify({data: data, key: 'BackSpace'}));
      } else {
        this.inputBuffer += data; // 将输入的数据添加到缓冲区
        this.terminal.write(data)
      }
    });

    this.socket.onmessage = (event) => {
      this.terminal.write(event.data);
    };

    window.addEventListener('resize', () => fitAddon.fit());
  },
  methods: {
    clearTerminal() {
      for (let i = 0; i < this.inputBuffer.length; i++) {
        this.terminal.write('\b \b');
      }
    },
    sendData(key) {
      this.socket.send(JSON.stringify({data: this.inputBuffer, key: key}));
      this.inputBuffer = '';
    }
  }
};
</script>

<style>
.container-fluid {
  background-color: #343a40;
  padding: 0;
}

.card {
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.5);
  border-radius: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
}

.card-header {
  font-size: 1.25rem;
  font-weight: 500;
  background-color: #1e1e1e;
  border-bottom: none;
}

#terminal {
  width: 100%;
  height: 100%;
}
</style>
