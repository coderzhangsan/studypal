export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: '个人品牌站',
    description: '基于 React 19 + Vite 7 + Tailwind CSS v4 的科技风个人网站',
    image: '/projects/placeholder-1.svg',
    githubUrl: 'https://github.com/zhangmenghui/my-website',
  },
  {
    id: 'proj-2',
    name: 'Todo App',
    description: '全栈待办事项应用，支持实时同步与离线缓存',
    image: '/projects/placeholder-2.svg',
    githubUrl: 'https://github.com/zhangmenghui/todo-app',
  },
  {
    id: 'proj-3',
    name: 'Weather CLI',
    description: '命令行天气查询工具，支持全球城市与 7 日预报',
    image: '/projects/placeholder-3.svg',
    githubUrl: 'https://github.com/zhangmenghui/weather-cli',
  },
  {
    id: 'proj-4',
    name: 'Markdown Notes',
    description: '基于 Markdown 的笔记应用，支持实时预览与标签管理',
    image: '/projects/placeholder-4.svg',
    githubUrl: 'https://github.com/zhangmenghui/md-notes',
  },
];
