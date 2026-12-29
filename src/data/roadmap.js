import { projects } from './projects.js';

const rawModules = [
  {
    id: 'software-engineering-fundamentals',
    title: 'Software Engineering Fundamentals',
    overview: 'Strengthen the engineering habits behind every AI-assisted change: understand systems, use Git safely, review code, and debug methodically.',
    whyItMatters: 'AI coding agents can modify code quickly, but reliable engineering judgment determines whether those changes are safe and maintainable.',
    example: 'Trace a request from a React component through an Express route to MongoDB.',
    documentation: [
      { label: 'MDN: HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
      { label: 'Git documentation', url: 'https://git-scm.com/doc' },
      { label: 'GitHub Skills', url: 'https://skills.github.com/' },
    ],
    topics: [
      'Understanding software engineering', 'Frontend, backend, and full-stack architecture', 'HTTP and HTTPS',
      'REST API fundamentals', 'Request and response lifecycle', 'JSON and API communication',
      'Authentication and authorization', 'Git fundamentals', 'Git branches and commits', 'Git diff',
      'Git revert and reset', 'Pull requests', 'Code review', 'Debugging fundamentals',
      'Repository structure', 'Codebase exploration', 'Dependency management', 'Clean code',
      'Software architecture basics', 'Design patterns fundamentals', 'Understanding technical debt',
    ],
    practicalTasks: [
      'Analyze an existing MERN project.', 'Trace a request from React to MongoDB.',
      'Identify architectural problems.', 'Create a feature branch and implement a change.',
      'Review and revert an AI-generated modification.',
    ],
  },
  {
    id: 'python-for-ai-engineering',
    title: 'Python for AI Engineering',
    overview: 'Build Python fluency for AI APIs, data processing, automation, agents, and scientific libraries.',
    whyItMatters: 'Most AI models, agent frameworks, and data tools are used from Python, so Python becomes the primary implementation language for this journey.',
    example: 'Build a small API client that downloads JSON and transforms it into a clean dataset.',
    documentation: [
      { label: 'Python documentation', url: 'https://docs.python.org/3/' },
      { label: 'NumPy documentation', url: 'https://numpy.org/doc/' },
      { label: 'pandas documentation', url: 'https://pandas.pydata.org/docs/' },
    ],
    topics: [
      'Python syntax revision', 'Variables and data types', 'Lists, tuples, dictionaries, and sets',
      'Functions', 'Classes and objects', 'Object-oriented programming', 'Modules and packages',
      'Virtual environments', 'pip', 'Exception handling', 'File handling', 'JSON handling',
      'Type hints', 'Decorators fundamentals', 'Iterators and generators', 'Async Python fundamentals',
      'NumPy basics', 'Pandas basics',
    ],
    practicalTasks: [
      'Build a Python utility.', 'Create an API client.', 'Process JSON data.',
      'Build a small data-processing application.',
    ],
  },
  {
    id: 'generative-ai-fundamentals',
    title: 'Generative AI Fundamentals',
    overview: 'Understand the models and concepts behind generative AI before wrapping APIs in application code.',
    whyItMatters: 'Model behavior, context limits, embeddings, and hallucinations directly affect the reliability of every LLM-powered feature.',
    example: 'Call an LLM API and compare how prompts and parameters change its structured output.',
    documentation: [
      { label: 'OpenAI API documentation', url: 'https://platform.openai.com/docs' },
      { label: 'Anthropic documentation', url: 'https://docs.anthropic.com/' },
      { label: 'Hugging Face documentation', url: 'https://huggingface.co/docs' },
    ],
    topics: [
      'What is artificial intelligence', 'Machine learning basics', 'Deep learning basics',
      'Neural networks', 'Natural language processing', 'Transformers architecture',
      'Attention mechanism', 'Large Language Models', 'Tokens', 'Tokenization', 'Embeddings',
      'Context windows', 'Training vs inference', 'Temperature and model parameters',
      'Prompt engineering', 'System prompts', 'User prompts', 'Structured output',
      'Hallucinations', 'Model limitations', 'Open-source vs closed-source models', 'API-based model usage',
    ],
    practicalTasks: [
      'Use an LLM API.', 'Compare different models.', 'Experiment with prompt engineering.',
      'Generate structured JSON output.',
    ],
  },
  {
    id: 'llm-application-development',
    title: 'LLM Application Development',
    overview: 'Turn model APIs into reliable applications with streaming, structured output, tools, and production controls.',
    whyItMatters: 'A model is only one part of an application. Context, tools, errors, cost, and user experience determine whether an LLM feature works in practice.',
    example: 'Build an AI chatbot with streaming responses, conversation history, and tool calling.',
    documentation: [
      { label: 'OpenAI API documentation', url: 'https://platform.openai.com/docs' },
      { label: 'Anthropic messages API', url: 'https://docs.anthropic.com/en/api' },
      { label: 'MDN: Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API' },
    ],
    topics: [
      'LLM APIs', 'API authentication', 'Model selection', 'Chat completion', 'Streaming responses',
      'Conversation history', 'System prompts', 'Structured outputs', 'Function calling', 'Tool calling',
      'JSON schema output', 'Context management', 'Token usage', 'Cost optimization', 'Error handling',
      'Rate limits', 'Retry mechanisms', 'Backend LLM integration', 'Frontend chat interfaces',
      'LLM application architecture',
    ],
    practicalTasks: [
      'Build an AI chatbot.', 'Add streaming responses.', 'Add conversation history.',
      'Add tool calling.', 'Build an AI assistant using MERN.',
    ],
  },
  {
    id: 'rag-development',
    title: 'RAG Development',
    overview: 'Build retrieval-augmented generation systems that ground model answers in your own documents and data.',
    whyItMatters: 'RAG connects LLMs to private knowledge, but retrieval quality, evaluation, and context construction determine answer quality.',
    example: 'Build a PDF question-answering system with chunking, embeddings, vector search, and cited answers.',
    documentation: [
      { label: 'LangChain documentation', url: 'https://python.langchain.com/docs/introduction/' },
      { label: 'Pinecone documentation', url: 'https://docs.pinecone.io/' },
      { label: 'Weaviate documentation', url: 'https://weaviate.io/developers/weaviate' },
    ],
    topics: [
      'Retrieval-Augmented Generation', 'RAG architecture', 'Document ingestion', 'Document parsing',
      'Chunking strategies', 'Embeddings', 'Vector databases', 'Similarity search', 'Metadata filtering',
      'Semantic search', 'Hybrid search', 'Retrieval pipelines', 'Context retrieval', 'Prompt construction',
      'RAG evaluation', 'Retrieval accuracy', 'Hallucination reduction', 'Reranking', 'Advanced RAG',
      'Knowledge base architecture', 'RAG deployment',
    ],
    practicalTasks: [
      'Build a PDF question-answering system.', 'Create a document search system.',
      'Build a personal knowledge assistant.', 'Implement a RAG application using MERN and Python.',
    ],
  },
  {
    id: 'ai-agent-development',
    title: 'AI Agent Development',
    overview: 'Design agents that perceive context, plan, use tools, verify outcomes, and know when to stop.',
    whyItMatters: 'Agents can complete multi-step work, but autonomy without memory, permissions, verification, and recovery creates unreliable systems.',
    example: 'Build a simple agent that uses tools, maintains state, handles errors, and verifies a task before reporting completion.',
    documentation: [
      { label: 'LangGraph documentation', url: 'https://langchain-ai.github.io/langgraph/' },
      { label: 'OpenAI tool calling', url: 'https://platform.openai.com/docs/guides/function-calling' },
      { label: 'Anthropic tool use', url: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use' },
    ],
    topics: [
      'What is an AI agent', 'AI chatbot vs AI agent', 'Agent architecture', 'Agent loops',
      'Observe, Think, Act, Verify', 'Reasoning and planning', 'Tool calling', 'Function execution',
      'Agent state', 'Short-term memory', 'Long-term memory', 'Context management',
      'Task decomposition', 'Autonomous execution', 'Human-in-the-loop', 'Agent permissions',
      'Error recovery', 'Retry mechanisms', 'Agent verification', 'Agent stopping conditions',
      'Agent evaluation', 'Agent limitations', 'Building custom AI agents',
    ],
    practicalTasks: [
      'Build a simple AI agent.', 'Give the agent tools.', 'Let it execute a task.', 'Add memory.',
      'Add error handling.', 'Add verification before reporting completion.',
    ],
  },
  {
    id: 'ai-coding-agents',
    title: 'AI Coding Agents and Agentic Coding',
    overview: 'Learn to use coding agents professionally across editors and terminals without losing control of the codebase.',
    whyItMatters: 'Agentic coding changes how features are built, but review, permissions, context, and verification remain your responsibility.',
    example: 'Ask a coding agent to plan and implement a feature, then review every modification and run the tests.',
    documentation: [
      { label: 'Cursor documentation', url: 'https://cursor.com/docs' },
      { label: 'Claude Code documentation', url: 'https://docs.anthropic.com/en/docs/claude-code' },
      { label: 'GitHub Copilot documentation', url: 'https://docs.github.com/en/copilot' },
    ],
    topics: [
      'Vibe coding vs AI-assisted coding vs agentic coding', 'AI coding assistants', 'AI coding agents',
      'Cursor', 'Claude Code', 'OpenCode', 'Codex', 'GitHub Copilot', 'IDE agent workflows',
      'Terminal agent workflows', 'Ask mode', 'Agent mode', 'Plan mode', 'Codebase indexing',
      'Repository context', 'Agent permissions', 'File editing', 'Terminal execution', 'Agent sessions',
      'Checkpoints', 'Context management', 'Model selection', 'Code review with agents',
      'Debugging with agents', 'Multi-file code modifications', 'Autonomous feature development',
      'Agent verification workflows',
    ],
    practicalTasks: [
      'Build a feature using an AI coding agent.', 'Let an agent explore an unfamiliar repository.',
      'Ask an agent to plan before coding.', 'Review all agent modifications.',
      'Let an agent implement and test a feature.', 'Compare different coding agents.',
    ],
  },
  {
    id: 'context-engineering',
    title: 'Context Engineering, Rules, and Skills',
    overview: 'Create persistent project instructions, reusable skills, and reliable context handoffs for coding agents.',
    whyItMatters: 'Good context makes agent behavior consistent across sessions. Rules and skills turn team conventions into reusable agent capabilities.',
    example: 'Create AGENTS.md instructions and reusable React, API, and testing skills for one project.',
    documentation: [
      { label: 'AGENTS.md', url: 'https://agents.md/' },
      { label: 'Claude Code configuration', url: 'https://docs.anthropic.com/en/docs/claude-code' },
      { label: 'Cursor rules', url: 'https://cursor.com/docs/context/rules' },
    ],
    topics: [
      'Prompt engineering revision', 'Context engineering', 'Repository context',
      'Context window management', 'Persistent project instructions', 'AGENTS.md', 'CLAUDE.md',
      'Cursor rules', 'Coding conventions', 'Project architecture instructions',
      'Agent task specifications', 'Acceptance criteria', 'Agent Skills', 'Skill architecture',
      'Creating reusable skills', 'Skill testing', 'Skill maintenance',
      'Tool-specific skill configuration', 'Session continuity', 'Context handoffs', 'Documentation for agents',
    ],
    practicalTasks: [
      'Create an AGENTS.md file.', 'Create a React development skill.',
      'Create a backend API development skill.', 'Create a testing skill.',
      'Reuse those skills across a project.',
    ],
  },
  {
    id: 'mcp-integration',
    title: 'MCP and AI Tool Integration',
    overview: 'Connect AI agents to browsers, GitHub, databases, documentation, and custom tools through MCP.',
    whyItMatters: 'MCP gives agents structured access to external capabilities, but every connection also introduces permission and security concerns.',
    example: 'Connect an MCP server to a coding agent and build a custom server with validated tools.',
    documentation: [
      { label: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/' },
      { label: 'MCP specification', url: 'https://spec.modelcontextprotocol.io/' },
      { label: 'GitHub MCP documentation', url: 'https://docs.github.com/en/github/model-context-protocol' },
    ],
    topics: [
      'Model Context Protocol', 'MCP architecture', 'MCP clients', 'MCP servers', 'MCP tools',
      'MCP resources', 'MCP prompts', 'JSON-RPC fundamentals', 'Tool discovery', 'Tool execution',
      'Local MCP servers', 'Remote MCP servers', 'MCP configuration', 'Authentication', 'Permissions',
      'MCP security', 'Browser integrations', 'GitHub integrations', 'Database integrations',
      'Documentation integrations', 'Creating custom MCP servers', 'Connecting MCP to coding agents',
    ],
    practicalTasks: [
      'Connect an MCP server to an AI agent.', 'Integrate browser tools.',
      'Integrate documentation search.', 'Build a custom MCP server.', 'Let an agent use external tools.',
    ],
  },
  {
    id: 'advanced-agentic-development',
    title: 'Advanced Agentic Development',
    overview: 'Coordinate specialized agents, delegate work, manage handoffs, and build reliable multi-agent workflows.',
    whyItMatters: 'Multi-agent systems can parallelize complex work, but coordination, shared context, and verification become harder as agent count grows.',
    example: 'Create planner, implementer, tester, and reviewer agents that complete one verified feature.',
    documentation: [
      { label: 'LangGraph multi-agent systems', url: 'https://langchain-ai.github.io/langgraph/use_cases/multi_agent/' },
      { label: 'LangGraph documentation', url: 'https://langchain-ai.github.io/langgraph/' },
    ],
    topics: [
      'Agent orchestration', 'Subagents', 'Multi-agent architecture', 'Task delegation',
      'Task decomposition', 'Parallel agent execution', 'Sequential agent execution', 'Shared context',
      'Agent communication', 'Agent handoffs', 'Conflict management', 'Planner agents',
      'Implementer agents', 'Testing agents', 'Reviewer agents', 'Agent hooks',
      'Workflow automation', 'Autonomous development', 'Agent checkpoints', 'Agent monitoring',
      'Agent evaluation', 'Agent reliability', 'Agent permission boundaries',
    ],
    practicalTasks: [
      'Build a frontend agent workflow.', 'Build a backend agent workflow.',
      'Build a testing agent workflow.', 'Create a planner and implementer workflow.',
      'Coordinate multiple agents on a project.', 'Build a multi-agent software development system.',
    ],
  },
  {
    id: 'production-engineering',
    title: 'Production Software Engineering with AI',
    overview: 'Use AI assistance while applying rigorous architecture, testing, security, and maintainability standards.',
    whyItMatters: 'Production systems require evidence, not just working code. AI can accelerate implementation, but verification and security remain mandatory.',
    example: 'Audit a MERN project, fix vulnerabilities, generate and verify tests, and refactor weak structure.',
    documentation: [
      { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
      { label: 'MDN Web security', url: 'https://developer.mozilla.org/en-US/docs/Web/Security' },
      { label: 'Playwright documentation', url: 'https://playwright.dev/docs/intro' },
      { label: 'Vitest documentation', url: 'https://vitest.dev/' },
    ],
    topics: [
      'Clean architecture', 'SOLID principles', 'Separation of concerns', 'Modular architecture',
      'API design', 'Database schema design', 'Database indexing', 'Error handling', 'Logging',
      'Performance optimization', 'Scalability', 'Maintainability', 'Refactoring', 'Unit testing',
      'Integration testing', 'API testing', 'End-to-end testing', 'Regression testing',
      'Test-driven development', 'Playwright', 'Jest or Vitest', 'Supertest',
      'AI-generated test verification', 'Authentication security', 'Authorization', 'JWT security',
      'Password hashing', 'Input validation', 'XSS', 'CSRF', 'Injection attacks', 'Rate limiting',
      'CORS', 'Environment variables', 'Secret management', 'Dependency vulnerabilities',
      'Prompt injection', 'Agent security', 'MCP security',
    ],
    practicalTasks: [
      'Audit a MERN project.', 'Fix security vulnerabilities.', 'Generate and verify tests.',
      'Refactor a poorly structured application.', 'Build a production-ready API.',
      'Perform an AI-assisted security review.',
    ],
  },
  {
    id: 'devops-and-advanced-projects',
    title: 'DevOps and Advanced Projects',
    overview: 'Package, test, deploy, and operate applications while completing portfolio-style AI engineering projects.',
    whyItMatters: 'Deployment and operations turn a working prototype into a maintainable production system and demonstrate end-to-end engineering ability.',
    example: 'Containerize an application, add CI/CD, deploy it, and monitor a production-like workflow.',
    documentation: [
      { label: 'Docker documentation', url: 'https://docs.docker.com/' },
      { label: 'Docker Compose documentation', url: 'https://docs.docker.com/compose/' },
      { label: 'GitHub Actions documentation', url: 'https://docs.github.com/en/actions' },
    ],
    topics: [
      'Docker', 'Docker Compose', 'Environment configuration', 'GitHub Actions', 'CI/CD',
      'Automated testing pipelines', 'Deployment workflows', 'Build debugging', 'Cloud deployment',
      'Database migrations', 'Monitoring', 'Logging', 'Production debugging', 'Application performance',
      'AI-assisted DevOps', 'Deployment automation', 'Project documentation', 'Production readiness',
    ],
    practicalTasks: [],
    projects,
  },
];

export function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function buildTopicDetails(title, module) {
  const firstTask = module.practicalTasks[0] || module.example;

  return {
    explanation: `${title} is a core part of ${module.title}. Learn what it does, how it works, and where it fits in a real AI engineering workflow.`,
    whyItMatters: module.whyItMatters,
    objectives: [
      `Understand ${title.toLowerCase()} and when to use it.`,
      `Apply ${title.toLowerCase()} in a small practical example.`,
      'Recognize common mistakes and limitations.',
    ],
    example: `For “${module.example}”, identify where ${title.toLowerCase()} would be used and why.`,
    exercise: firstTask,
    documentation: module.documentation,
  };
}

function normalizeTopic(topic, module, topicIndex) {
  const title = typeof topic === 'string' ? topic : topic.title;
  const overrides = typeof topic === 'string' ? {} : topic;

  return {
    ...buildTopicDetails(title, module),
    ...overrides,
    id: `${module.id}--${slugify(title)}`,
    title,
    moduleId: module.id,
    moduleNumber: module.number,
    moduleTitle: module.title,
    index: topicIndex,
  };
}

export const roadmapModules = rawModules.map((module, moduleIndex) => {
  const normalizedModule = { ...module, number: moduleIndex + 1 };

  return {
    ...normalizedModule,
    topics: module.topics.map((topic, topicIndex) => normalizeTopic(topic, normalizedModule, topicIndex)),
    practicalTasks: module.practicalTasks.map((title, taskIndex) => ({
      id: `${module.id}--task-${taskIndex + 1}`,
      title,
      moduleId: module.id,
      moduleNumber: normalizedModule.number,
      moduleTitle: normalizedModule.title,
    })),
  };
});

export const allTopics = roadmapModules.flatMap((module) => module.topics);
export const allPracticalTasks = roadmapModules.flatMap((module) => module.practicalTasks);
export const totalTopics = allTopics.length;

export function findTopic(topicId) {
  for (const module of roadmapModules) {
    const topic = module.topics.find((item) => item.id === topicId);
    if (topic) return { module, topic };
  }
  return null;
}

export function findPracticalTask(taskId) {
  for (const module of roadmapModules) {
    const task = module.practicalTasks.find((item) => item.id === taskId);
    if (task) return { module, task };
  }
  return null;
}
