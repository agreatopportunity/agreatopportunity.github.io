<p align="center">
  <img src="assets/readme-hero.svg" width="100%" alt="Burton Cummings, AI Engineer and Blockchain Developer. Welcome to the portfolio behind agreatopportunity.github.io." />
</p>

<p align="center">
  <a href="https://agreatopportunity.github.io/"><img src="https://img.shields.io/badge/Visit%20the%20Site-FF7A1A?style=for-the-badge&labelColor=161F2C" alt="Visit the site" /></a>
  <a href="https://www.youtube.com/@Burton_Cummings"><img src="https://img.shields.io/badge/YouTube-161F2C?style=for-the-badge&logo=youtube&logoColor=FF7A1A" alt="Burton Cummings on YouTube" /></a>
  <a href="https://live-voice-vision-ai-share.hashnode.dev/"><img src="https://img.shields.io/badge/Hashnode-161F2C?style=for-the-badge&logo=hashnode&logoColor=22D3EE" alt="Burton Cummings on Hashnode" /></a>
  <a href="https://burtronimus.substack.com/"><img src="https://img.shields.io/badge/Substack-161F2C?style=for-the-badge&logo=substack&logoColor=FF7A1A" alt="Burton Cummings on Substack" /></a>
  <a href="https://github.com/agreatopportunity"><img src="https://img.shields.io/badge/GitHub%20Profile-161F2C?style=for-the-badge&logo=github&logoColor=22D3EE" alt="Burton Cummings on GitHub" /></a>
</p>

# Welcome to the workshop

Hey, glad you stopped by! 👋

This repository is the source code for **[agreatopportunity.github.io](https://agreatopportunity.github.io/)**, the portfolio of **Burton Cummings**, an AI engineer and blockchain developer. Burton builds self-hosted AI that runs on hardware he owns: voice assistants, agents, memory and business apps, all powered by local models. He also builds **TRU**, a blockchain written from scratch in C++.

Every page of the site lives here as a single HTML file, with its styles, pictures and interactive demos built right in. To make it easy to explore, the tour below is organized into **seven chapters**. Each one tells you what the pages are about and why you might want to open them. Jump in anywhere.

| | Chapter | What's inside |
|---|---|---|
| 🚪 | [Chapter 01 · Start Here](#chapter-01--start-here) | The front door: home, about, projects, guides and contact |
| 🧠 | [Chapter 02 · Learning AI from the Ground Up](#chapter-02--learning-ai-from-the-ground-up) | Linear regression, the training loop, and a language model from scratch |
| 🏠 | [Chapter 03 · Self-Hosted AI: Inside NEMOTRON](#chapter-03--self-hosted-ai-inside-nemotron) | A personal AI harness, its memory, its guardrails, and how it is watched |
| 🎙️ | [Chapter 04 · Voice, Vision and Avatars](#chapter-04--voice-vision-and-avatars) | Assistants you can talk to and show things to, a phone assistant, security cameras, and talking faces |
| 🐝 | [Chapter 05 · Agents and Automation](#chapter-05--agents-and-automation) | How AI agents work, a hive of agents that checks its own work, workflows that keep a person in control, and one control station for your AI servers |
| 🔗 | [Chapter 06 · TRU Blockchain](#chapter-06--tru-blockchain) | A blockchain written from scratch in C++, opened up piece by piece |
| 🌟 | [Chapter 07 · Mindset and Leadership](#chapter-07--mindset-and-leadership) | Stories on toughness, focus and leading by serving |

---

<p align="center">
  <img src="assets/readme-chapter-01.svg" width="100%" alt="Chapter 01: Start Here" />
</p>

## Chapter 01 · Start Here

**The front door.** These are the pages that introduce Burton, show the whole body of work at a glance, and give you a way to say hello. Start here if you want the big picture before diving into a single topic.

| Page | Why open it |
|---|---|
| 🏠 [**Home**](https://agreatopportunity.github.io/) | The overview: AI that runs on hardware you own, the Forge suite of self-hosted apps, and TRU. |
| 👋 [**About**](https://agreatopportunity.github.io/about.html) | Who Burton is: a self-taught AI engineer and blockchain developer who builds on consumer hardware. |
| 🧰 [**Projects**](https://agreatopportunity.github.io/projects.html) | Self-hosted AI apps, language model training, voice agents and the TRU blockchain, all in one place. |
| 📚 [**Guides**](https://agreatopportunity.github.io/tutorials.html) | The full reading list of guides and write-ups, handy if you like to browse by topic. |
| ✉️ [**Contact**](https://agreatopportunity.github.io/contact.html) | Want a demo of the Forge apps, a custom build, or have a question about a guide? This is the place. |

---

<p align="center">
  <img src="assets/readme-chapter-02.svg" width="100%" alt="Chapter 02: Learning AI from the Ground Up" />
</p>

## Chapter 02 · Learning AI from the Ground Up

**From one straight line to a language model.** A hands-on path through PyTorch that starts small and keeps climbing. Open these if you want to understand what actually happens while a model learns, with code you can run and demos you can play with.

| Page | Why open it |
|---|---|
| 📈 [**Linear Regression by Hand in PyTorch**](https://agreatopportunity.github.io/linear-regression.html) | Mean squared error and gradient descent worked out by hand, then in code, with an interactive demo. |
| 🔁 [**Master the Training Loop in PyTorch**](https://agreatopportunity.github.io/training-loop.html) | Forward pass, loss, backward pass and update, with runnable code, exercises and a 3D gradient descent demo. |
| 🏭 [**Training a Language Model from Scratch on a Consumer GPU**](https://agreatopportunity.github.io/train-language-model.html) | How the LLM Factory project prepares data, trains a language model, fine-tunes it for chat and exports it to run locally. |
| 🧠 [**Train Your Own 240M Language Model, From Random Numbers to Chat**](https://agreatopportunity.github.io/train-240m-language-model.html) | Watch a small model learn Shakespeare, then follow the 240M training recipe from data preparation through chat tuning and export. |

---

<p align="center">
  <img src="assets/readme-chapter-03.svg" width="100%" alt="Chapter 03: Self-Hosted AI, Inside NEMOTRON" />
</p>

## Chapter 03 · Self-Hosted AI: Inside NEMOTRON

**Meet NEMOTRON.** NEMOTRON is Burton's personal, self-hosted AI harness: local language models, speech, vision, memory and its own eval suite. *(It's his own project, separate from NVIDIA's model family of the same name.)* This chapter opens it up and looks at the parts around the model. It's for anyone curious about running a capable AI at home and keeping it understandable.

| Page | Why open it |
|---|---|
| 🧠 [**How I Built NEMOTRON, a Self-Hosted AI**](https://agreatopportunity.github.io/nemotron-self-hosted-ai.html) | What every module does, and how to build your own self-hosted AI assistant step by step. |
| 🏛️ [**The Lyceum: 12 Layers Around My AI Model**](https://agreatopportunity.github.io/nemotron-lyceum-layers.html) | Twelve philosopher-named layers that check everything going into and out of NEMOTRON, and why a model needs them. |
| 🔭 [**Why I Watch My AI**](https://agreatopportunity.github.io/nemotron-observatory.html) | Neural Trace and the Astronomer's Notebook: one shows what the AI looks up before an answer, the other how it changes over hundreds of them. |
| 🗂️ [**How My AI Remembers**](https://agreatopportunity.github.io/nemotron-second-brain.html) | Five kinds of memory, one front desk and a night librarian: memory, RAG and a second brain for a self-hosted AI. |
| ⚡ [**57 Billion Parameters, 3 Billion at a Time**](https://agreatopportunity.github.io/local-ai-2027.html) | Why local AI got fast, with speeds from Burton's own two GPUs, new model ratings and what it costs to run at home. |

---

<p align="center">
  <img src="assets/readme-chapter-04.svg" width="100%" alt="Chapter 04: Voice, Vision and Avatars" />
</p>

## Chapter 04 · Voice, Vision and Avatars

**AI you can talk to, interrupt and show things to.** This chapter is about giving local models ears, eyes and a face, all on consumer graphics cards. Open it if voice assistants and talking avatars sound like fun to build.

| Page | Why open it |
|---|---|
| 🎧 [**Building a Local Voice Assistant on Two Consumer GPUs**](https://agreatopportunity.github.io/local-voice-assistant.html) | How an RTX 4060 Ti and a TITAN V split the work of listening, thinking and speaking, with streaming speech and voice commands. |
| 👀 [**Build a Live Voice and Vision AI Assistant**](https://agreatopportunity.github.io/build-live-voice-vision-ai.html) | A private AI you can talk to, interrupt and show things to: models, code, LiveKit, voices and faces, with a free starter kit. |
| 📞 [**Build an AI That Makes and Answers Your Phone Calls**](https://agreatopportunity.github.io/ai-phone-assistant-callforge.html) | How the CallForge phone assistant works, how to install it and connect a real number, and how each answer is checked, with a free starter kit. |
| 📹 [**Build Your Own AI Security Cameras, With No Monthly Bill**](https://agreatopportunity.github.io/self-hosted-ai-security-cameras.html) | A self-hosted camera system that records around the clock, notices people and vehicles, and keeps the video in your own building, with a free starter kit. |
| 🎭 [**How to Build Local AI Avatars with ComfyUI and MuseTalk**](https://agreatopportunity.github.io/comfyui-musetalk-ai-avatars.html) | One portrait, twelve performances, any script: talking AI avatars on one home graphics card, with the full workflow and code. |
| 🖥️ [**BuRtRoNiMuS A.i Interface Preview**](https://agreatopportunity.github.io/burtronimus-ai.html) | A look at the interface of BuRtRoNiMuS A.i, an AI assistant and creative studio. |

---

<p align="center">
  <img src="assets/readme-chapter-05.svg" width="100%" alt="Chapter 05: Agents and Automation" />
</p>

## Chapter 05 · Agents and Automation

**Put AI to work, carefully.** Agents and automations can take on real jobs, and these guides explain how they work under the hood and how to keep a person in charge. Great for builders who want practical steps instead of hype.

| Page | Why open it |
|---|---|
| 🤖 [**AI Agents Guide 2027**](https://agreatopportunity.github.io/agents-guide.html) | The loop inside every agent framework, which framework to pick, starter code, and how to deploy safely. |
| 🐝 [**Build a Swarm of AI Agents That Checks Its Own Work**](https://agreatopportunity.github.io/ai-agent-swarm-agentforge.html) | How AgentForge, a hive of AI agents, plans, hands off and checks work, including what broke, what fixed it, and a free kit. |
| 🔄 [**n8n AI Automation Guide 2027**](https://agreatopportunity.github.io/n8n-ai-automation.html) | Self-host n8n with Docker or npm, connect cloud or local AI models, and build workflows that keep a person in control. |
| 🖥️ [**Run All Your AI Servers From One Control Station**](https://agreatopportunity.github.io/ai-control-station-forgecore.html) | Why a central hub beats separate setups, how to install and monitor one, and what every tab in ForgeCore does, with a free starter kit. |

---

<p align="center">
  <img src="assets/readme-chapter-06.svg" width="100%" alt="Chapter 06: TRU Blockchain" />
</p>

## Chapter 06 · TRU Blockchain

**A blockchain written from scratch in C++.** TRU is an independent proof-of-work chain with a UTXO ledger, smart contracts, native tokens and AI oracle support. It launched fair: no premine, no presale, no token sale. This chapter is the guided tour, with screenshots, demos you can try, and videos to watch along.

| Page | Why open it |
|---|---|
| 🔗 [**Inside TRU Blockchain: Toolbox, Tokens and Smart Contracts**](https://agreatopportunity.github.io/tru-blockchain.html) | Explorer screenshots, local demos, wallet tutorials, opcode references, data feeds and read-only CLI examples. Try editing a block and watch the later hashes change. |
| ▶️ [**TRU on YouTube**](https://www.youtube.com/@Burton_Cummings) | Watch the walkthroughs on Burton's channel. |
| 💻 [**TRU Core source code**](https://github.com/TokenizedRealUtility/TRU-Core) | The C++ code behind the chain. |
| 🌐 [**TRU network site**](https://tokenizedrealutility.com) | The explorer and network home for TRU. |

---

<p align="center">
  <img src="assets/readme-chapter-07.svg" width="100%" alt="Chapter 07: Mindset and Leadership" />
</p>

## Chapter 07 · Mindset and Leadership

**The human side of building.** Not every page here is about code. This one is about the habits that keep long projects moving: toughness, focus, and helping other people succeed.

| Page | Why open it |
|---|---|
| 🌟 [**The Excellence Mindset**](https://agreatopportunity.github.io/leadership.html) | Five stories on mental toughness, servant leadership, focus and operational excellence, each with practical steps. |

---

## Follow along

New write-ups and videos show up here too:

- ▶️ **YouTube:** [youtube.com/@Burton_Cummings](https://www.youtube.com/@Burton_Cummings)
- ✍️ **Hashnode:** [live-voice-vision-ai-share.hashnode.dev](https://live-voice-vision-ai-share.hashnode.dev/)
- 📬 **Substack:** [burtronimus.substack.com](https://burtronimus.substack.com/)
- 💼 **LinkedIn:** [linkedin.com/in/burton-cummings-b54710143](https://www.linkedin.com/in/burton-cummings-b54710143)
- 🤗 **Hugging Face:** [huggingface.co/Burtron](https://huggingface.co/Burtron)
- 👩‍💻 **Dev.to:** [dev.to/burton_cummings](https://dev.to/burton_cummings)

<p align="center">
  <img src="assets/readme-footer.svg" width="100%" alt="When one teaches, two learn" />
</p>

<p align="center">
  <b>Thanks for reading. Pick a chapter and enjoy the tour! ⭐</b>
</p>
