export interface Project {
  name: string;
  description: string;
  tags: string[];
  url: string;
  category: string;
  preview: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "ctf-toolkit",
    description: "本地 CTF Web 工具台：多任务并行，Tauri 桌面 + 浏览器双模式。",
    tags: ["Python", "Tauri", "CTF", "Web Security"],
    url: "https://github.com/Xendr1a/ctf-toolkit",
    category: "Web Security · CTF",
    preview: "ctf-toolkit",
    featured: true,
  },
  {
    name: "My_config",
    description: "Twilight 的 Niri / Noctalia 桌面配置：niri、tmux、zsh 与工具链 dotfiles。",
    tags: ["TypeScript", "Niri", "Linux", "Dotfiles"],
    url: "https://github.com/Xendr1a/My_config",
    category: "Linux · Developer Tools",
    preview: "config/",
    featured: true,
  },
  {
    name: "terminal-fortune",
    description: "新开 shell 时随机显示一句安慰或自嘲，配色随情绪（纯 zsh，无额外依赖）。",
    tags: ["Shell", "Zsh", "CLI"],
    url: "https://github.com/Xendr1a/terminal-fortune",
    category: "Developer Tools",
    preview: "$ fortune",
    featured: true,
  },
  {
    name: "keyboard-blindbox",
    description: "每按 N 次 Enter 随机回显一条中英文名言（zsh ZLE widget，零 fork）。",
    tags: ["Python", "Zsh", "ZLE"],
    url: "https://github.com/Xendr1a/keyboard-blindbox",
    category: "Developer Tools",
    preview: "[blindbox]",
  },
  {
    name: "commit-bgm",
    description: "git commit 成功或失败时异步播放合成音效（zsh 包装函数与 git hook 两种装法）。",
    tags: ["Shell", "Git", "Audio"],
    url: "https://github.com/Xendr1a/commit-bgm",
    category: "Developer Tools",
    preview: "git commit ♪",
  },
  {
    name: "terminal-color-egg",
    description: "ls 偶尔按 ROYGBIV 循环给文件名上色（zsh 包装，默认 5% 概率）。",
    tags: ["Shell", "Zsh", "CLI"],
    url: "https://github.com/Xendr1a/terminal-color-egg",
    category: "Developer Tools",
    preview: "ls --rainbow",
  },
  {
    name: "readme-like-counter",
    description: "README 计数徽章：每次 push 由 GitHub Action 自动加一，无需服务端。",
    tags: ["Python", "GitHub Actions"],
    url: "https://github.com/Xendr1a/readme-like-counter",
    category: "Developer Tools",
    preview: "likes: 1",
  },
  {
    name: "niri-displays",
    description: "Niri 显示器布局与缩放的小工具。",
    tags: ["Luau", "Niri", "Linux"],
    url: "https://github.com/Xendr1a/niri-displays",
    category: "Linux",
    preview: "display / scale",
  },
  {
    name: "mbr-snake",
    description: "实模式汇编贪吃蛇（汇编课）：510B MBR 单扇区直启，nasm -f bin + qemu，BIOS 中断 10h/1Ah/16h/15h。",
    tags: ["Assembly", "x86", "QEMU"],
    url: "https://github.com/Xendr1a/mbr-snake",
    category: "Low-level",
    preview: "0x7C00",
  },
  {
    name: "minishell",
    description: "教学向 POSIX shell（OS 课）：REPL、fork/execvp/waitpid、内建、后台作业与 SIGCHLD、Ctrl-C 范围、管道与重定向。",
    tags: ["C", "POSIX", "OS"],
    url: "https://github.com/Xendr1a/minishell",
    category: "Systems",
    preview: "minishell>",
  },
];
