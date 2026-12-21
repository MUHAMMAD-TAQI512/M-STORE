/* ============================================================
   M-TAQI-STUDIO — README.js
   Full README rendered as HTML. Ready to run.
   Usage:
       <script src="mtaqi-readme.js"></script>
   ============================================================ */
(function () {
  "use strict";

  var CSS = `
    .mt-root {
      box-sizing: border-box;
      max-width: 980px;
      margin: 0 auto;
      padding: 32px 20px 60px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
                   Helvetica, Arial, sans-serif;
      color: #24292f;
      line-height: 1.65;
      font-size: 16px;
    }
    .mt-root * { box-sizing: border-box; }
    .mt-root img { max-width: 100%; }

    /* ---------- HERO ---------- */
    .mt-hero { text-align: center; }
    .mt-avatars {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .mt-avatar {
      width: 130px;
      height: 130px;
      object-fit: cover;
      border-radius: 50%;
      border: 3px solid #ff9d00;
      margin-bottom: 10px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, .14);
      background: #fff;
    }
    .mt-hero h1 {
      font-size: 2.2rem;
      font-weight: 800;
      margin: 12px 0 8px;
      color: #1f2937;
      letter-spacing: .5px;
    }
    .mt-tagline { margin: 6px 0; font-size: 1rem; color: #374151; }
    .mt-sub { margin: 6px 0 4px; color: #6b7280; font-size: .95rem; }

    /* ---------- BADGES ---------- */
    .mt-badges {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 10px;
      margin: 20px 0 4px;
    }
    .mt-badges a { display: inline-block; line-height: 0; }
    .mt-badges img { height: 28px; width: auto; display: block; }

    /* ---------- TYPOGRAPHY ---------- */
    .mt-root h3 {
      font-size: 1.35rem;
      font-weight: 700;
      margin: 30px 0 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #ffd21e;
      color: #1f2937;
    }
    .mt-root h4 {
      font-size: 1.08rem;
      font-weight: 700;
      margin: 20px 0 6px;
      color: #1f2937;
    }
    .mt-root p { margin: 10px 0; }
    .mt-root a { color: #0969da; text-decoration: none; }
    .mt-root a:hover { text-decoration: underline; }

    .mt-root ul { padding-left: 22px; margin: 10px 0; }
    .mt-root li { margin: 6px 0; }

    /* ---------- CODE ---------- */
    .mt-root code {
      background: #f6f8fa;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 2px 6px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: .88em;
      color: #b3306b;
      white-space: nowrap;
    }

    /* ---------- DIVIDER ---------- */
    .mt-root hr {
      border: none;
      height: 2px;
      margin: 28px 0;
      border-radius: 2px;
      background: linear-gradient(90deg, #ffd21e 0%, #6366f1 100%);
      opacity: .55;
    }

    /* ---------- TABLES ---------- */
    .mt-table-wrap {
      width: 100%;
      overflow-x: auto;
      margin: 14px 0;
      -webkit-overflow-scrolling: touch;
    }
    .mt-root table {
      width: 100%;
      border-collapse: collapse;
      font-size: 15px;
      min-width: 620px;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      overflow: hidden;
    }
    .mt-root thead th {
      text-align: left;
      padding: 12px 14px;
      font-weight: 700;
      color: #1f2937;
      background: linear-gradient(90deg, #fff7e0 0%, #eef0ff 100%);
      border-bottom: 2px solid #e5e7eb;
      white-space: nowrap;
    }
    .mt-root tbody td {
      padding: 11px 14px;
      border-top: 1px solid #eef0f2;
      vertical-align: middle;
    }
    .mt-root tbody tr:nth-child(even) td { background: #fafbfc; }
    .mt-root tbody tr:hover td { background: #fffdf3; }

    /* ---------- FOOTER ---------- */
    .mt-footer {
      text-align: center;
      margin-top: 32px;
      padding-top: 18px;
      border-top: 1px solid #e5e7eb;
      color: #374151;
      font-size: 1rem;
    }

    @media (max-width: 520px) {
      .mt-root { padding: 22px 14px 46px; }
      .mt-hero h1 { font-size: 1.7rem; }
      .mt-avatar { width: 100px; height: 100px; }
    }
  `;

  var HTML = `
  <!--
  ---
  title: M-TAQI-STUDIO
  emoji: 🐨
  colorFrom: yellow
  colorTo: indigo
  sdk: static
  pinned: false
  license: mit
  ---
  -->

  <div class="mt-hero">
    <div class="mt-avatars">
      <img class="mt-avatar" src="https://yt3.ggpht.com/3fZrMJctbJI1GBHd01n8mz236L_B0Lpo2Cluzr3PttQj1WvOVN3lOaz2eWFqKvUYqBQ5vhXRyjP8=s640-c-fcrop64=1,00000000ffffffff-rw-nd-v1" alt="Muhammad Taqi - Founder of M-TAQI-STUDIO" width="130">
      <img class="mt-avatar" src="https://yt3.ggpht.com/A6t3SspjnJVNmBr-PLABIpdT_n1V7s1YgFKWKw2QF9qnYh69GuI5HAd7S2oUHKzJCGBnlTbiFvsUgQ=s640-c-fcrop64=1,00004659ffffb9a6-rw-nd-v1" alt="Muhammad Taqi - Founder of M-TAQI-STUDIO" width="130">
    </div>

    <h1>🚀 M.TAQI-STUDIO</h1>
    <p class="mt-tagline"><b>AI Model Developer • Text Generation • Image-Text-to-Text • Image Generation • Video Generation</b></p>
    <p class="mt-sub"><i>A Flagship AI Research &amp; Model Development Division of <a href="https://taqi-company.duckdns.org/">M.TAQI-COMPANY</a></i></p>

    <p class="mt-badges">
      <a href="https://huggingface.co/M-TAQI-STUDIO"><img src="https://img.shields.io/badge/🤗_Hugging_Face-M.TAQI--STUDIO-FFD21E?style=for-the-badge" alt="HF Organization"></a>
      <a href="https://github.com/M-TAQI-STUDIO"><img src="https://img.shields.io/badge/👑_GITHUB-M.TAQI--STUDIO-FFD21E?style=for-the-badge" alt="GITHUB Organization"></a>
      <a href="https://m-taqi-studio.oneapp.dev/"><img src="https://img.shields.io/badge/🤗_ONEAPP-M.TAQI--STUDIO-FFD21E?style=for-the-badge" alt="ONEAPP Organization"></a>
      <a href="https://m.ryooo.duckdns.org/@M.TAQI-STUDIO"><img src="https://img.shields.io/badge/🤗_M.STUDIO-M.TAQI--STUDIO-FFD21E?style=for-the-badge" alt="M.STUDIO Organization"></a>
      <a href="https://m-taqi-studio-web.static.hf.space"><img src="https://img.shields.io/badge/%F0%9F%8C%90_MUHAMMAD_TAQI_Website-Visit_Now-0078D4?style=for-the-badge" alt="MUHAMMAD TAQI Website"></a>
      <a href="https://avelia.oneapp.dev/"><img src="https://img.shields.io/badge/🌟_Main_Project-AVELIA-ff9d00?style=for-the-badge" alt="AVELIA"></a>
      <a href="https://m.taqi-studio.duckdns.org/"><img src="https://img.shields.io/badge/🌐_Studio_Website-Visit_Now-0078D4?style=for-the-badge" alt="Studio Website"></a>
      <a href="https://taqi-company.duckdns.org/"><img src="https://img.shields.io/badge/🏢_Parent_Company-M.TAQI--COMPANY-2ea44f?style=for-the-badge" alt="Parent Company"></a>
    </p>
  </div>

  <hr>

  <h3>👋 About M-TAQI-STUDIO</h3>

  <p><b>M.TAQI-STUDIO</b> is an AI model development studio founded by <b>Muhammad Taqi</b> (Born: November 25, 2009), operating under <b>M.TAQI-COMPANY</b>.</p>

  <p>We are a <b>Hugging Face–focused model developer</b>, building and open-sourcing next-generation <b>text generation</b>, <b>image-text-to-text (vision-language)</b>, <b>image generation</b>, and <b>video generation</b> models — along with the web platforms, desktop software, and browser-based games that run them.</p>

  <p>Our model families — <b>LYRA</b>, <b>SLORA</b>, <b>QUEEN</b>, and our video series — are trained, fine-tuned, and published as reusable checkpoints, Spaces, and inference-ready pipelines.</p>

  <hr>

  <h3>🧠 What We Build on Hugging Face</h3>

  <div class="mt-table-wrap">
    <table>
      <thead>
        <tr>
          <th>Task / Pipeline</th>
          <th>Model Series</th>
          <th>Status</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>📝 <b>Text Generation</b></td>
          <td><code>LYRA</code></td>
          <td>✅ Active</td>
          <td>Instruction-tuned LLMs, chat models, and reasoning-tuned checkpoints</td>
        </tr>
        <tr>
          <td>🖼️➡️📝 <b>Image-Text-to-Text</b></td>
          <td><code>QUEEN</code></td>
          <td>✅ Active</td>
          <td>Vision-Language Models (VLM) for captioning, VQA, OCR &amp; document understanding</td>
        </tr>
        <tr>
          <td>🎨 <b>Image Generation</b></td>
          <td><code>SLORA</code></td>
          <td>✅ Active</td>
          <td>Text-to-image diffusion models, LoRA adapters &amp; style fine-tunes</td>
        </tr>
        <tr>
          <td>🎬 <b>Video Generation</b></td>
          <td><code>M-TAQI Video Series</code></td>
          <td>🚧 In Development</td>
          <td>Text-to-video &amp; image-to-video generation models</td>
        </tr>
        <tr>
          <td>🗣️ <b>Text-to-Speech / Audio</b></td>
          <td><code>LYRA-Audio</code></td>
          <td>🔜 Planned</td>
          <td>Speech synthesis &amp; voice cloning pipelines</td>
        </tr>
        <tr>
          <td>🔍 <b>Embeddings &amp; Rerankers</b></td>
          <td><code>LYRA-Embed</code></td>
          <td>🔜 Planned</td>
          <td>Semantic search, RAG embeddings &amp; retrieval models</td>
        </tr>
      </tbody>
    </table>
  </div>

  <hr>

  <h3>📦 Model Families</h3>

  <h4>📝 LYRA Series — Text Generation</h4>
  <p>Our flagship <b>large language model</b> line. Instruction-tuned, chat-ready, and optimized for both local inference and Hugging Face Inference Endpoints.</p>
  <ul>
    <li><b>Pipeline:</b> <code>text-generation</code></li>
    <li><b>Focus:</b> Chat, reasoning, code generation, instruction following</li>
  </ul>

  <h4>🖼️ QUEEN Series — Image-Text-to-Text</h4>
  <p>Our <b>multimodal / vision-language</b> line. Models take an image + text prompt and return text — built for captioning, visual question answering, and document/OCR understanding.</p>
  <ul>
    <li><b>Pipeline:</b> <code>image-text-to-text</code></li>
    <li><b>Focus:</b> VQA, image captioning, OCR, multimodal reasoning</li>
    <li><b>Also includes:</b> Interactive Spaces &amp; demos</li>
  </ul>

  <h4>🎨 SLORA Series — Image Generation</h4>
  <p>Our <b>diffusion &amp; adapter</b> line. Text-to-image base models plus lightweight LoRA fine-tunes for fast, style-specific generation.</p>
  <ul>
    <li><b>Pipeline:</b> <code>text-to-image</code></li>
    <li><b>Focus:</b> Text-to-image synthesis, LoRA adapters, style control</li>
  </ul>

  <h4>🎬 M.TAQI Video Series — Video Generation</h4>
  <p>Our upcoming <b>text-to-video</b> and <b>image-to-video</b> models for short-form generative video.</p>
  <ul>
    <li><b>Pipeline:</b> <code>text-to-video</code> / <code>image-to-video</code></li>
    <li><b>Focus:</b> Motion synthesis, cinematic clips, image animation</li>
  </ul>

  <hr>

  <h3>❤️ The Heart of Our Ecosystem: <a href="https://avelia.oneapp.dev/">AVELIA</a></h3>

  <p><b>AVELIA</b> is our flagship all-in-one creation platform where anyone can build and publish digital products without limits — powered by the same models we publish on Hugging Face:</p>

  <ul>
    <li>🎮 <b>14,500+ Games Builder:</b> Create, customize, and publish over 14,500+ games in minutes.</li>
    <li>🤖 <b>Custom AI Creator:</b> Build and deploy your own AI assistants and chatbots.</li>
    <li>🛠️ <b>Personal Studio Suite:</b> Launch your own complete studio featuring built-in <b>Game Builders</b> and <b>Web Builders</b>.</li>
  </ul>

  <hr>

  <h3>👨‍💻 Leadership &amp; Core Team</h3>

  <p>All accounts, models, and repositories under this organization are owned and managed by <b>Muhammad Taqi</b>:</p>

  <div class="mt-table-wrap">
    <table>
      <thead>
        <tr>
          <th>Role</th>
          <th>Hugging Face Profile</th>
          <th>Model Focus</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>👑 <b>Founder &amp; Model Developer</b></td>
          <td><a href="https://huggingface.co/muhammad-taqi512">@muhammad-taqi512</a></td>
          <td><code>LYRA</code> Text Generation Series • Architecture &amp; Management</td>
        </tr>
        <tr>
          <td>⚡ <b>Core Member</b></td>
          <td><a href="https://huggingface.co/MUSTJAB-KING">@MUSTJAB-KING</a></td>
          <td><code>QUEEN</code> Image-Text-to-Text (VLM) Series &amp; Spaces</td>
        </tr>
        <tr>
          <td>🔥 <b>Core Member</b></td>
          <td><a href="https://huggingface.co/SLORA">@SLORA</a></td>
          <td><code>SLORA</code> Image Generation Series • Text-to-Image &amp; LoRA Adapters</td>
        </tr>
      </tbody>
    </table>
  </div>

  <hr>

  <h3>🛠️ Expertise &amp; Tech Stack</h3>

  <ul>
    <li><b>Core Roles:</b> AI Model Developer • LLM &amp; VLM Trainer • Diffusion Model Developer • Software Architect • Full-Stack, App &amp; Game Developer</li>
    <li><b>Model Domains:</b> Text Generation • Image-Text-to-Text • Image Generation • Video Generation • Fine-Tuning • LoRA / PEFT • Inference Optimization</li>
    <li><b>Languages &amp; Tools:</b> <code>Python</code> <code>PyTorch</code> <code>Transformers</code> <code>Diffusers</code> <code>PEFT</code> <code>JavaScript</code> <code>HTML</code> <code>CSS</code> <code>C</code> <code>C++</code> <code>C#</code> <code>Java</code> <code>Ruby</code> <code>NOVA</code> <code>BAT</code> <code>YML</code></li>
  </ul>

  <hr>

  <h3>🌐 Connect With Our Network</h3>

  <ul>
    <li><b>Hugging Face Organization:</b> <a href="https://huggingface.co/M-TAQI-STUDIO">M-TAQI-STUDIO</a></li>
    <li><b>Hugging Face Profiles:</b> <a href="https://huggingface.co/muhammad-taqi512">muhammad-taqi512</a> • <a href="https://huggingface.co/MUSTJAB-KING">MUSTJAB-KING</a> • <a href="https://huggingface.co/SLORA">SLORA</a></li>
    <li><b>Websites:</b> <a href="https://m.taqi-studio.duckdns.org/">M.TAQI-STUDIO Official</a> • <a href="https://taqi-company.duckdns.org/">M.TAQI-COMPANY</a> • <a href="https://m-taqi-studio-web.static.hf.space">MUHAMMAD TAQI Official</a> • <a href="https://avelia.oneapp.dev/">AVELIA Platform</a></li>
    <li><b>YouTube Channels:</b> <a href="https://www.youtube.com/@M.TAQI-STUDIO">@M.TAQI-STUDIO</a> • <a href="https://www.youtube.com/@M.TAQI-COMPANY">@M.TAQI-COMPANY</a> • <a href="https://www.youtube.com/@AVELIA.S">@AVELIA.S</a> • <a href="https://www.youtube.com/@LYRAMOON-STUDIO">@LYRAMOON-STUDIO</a></li>
    <li><b>Social:</b> <a href="https://www.facebook.com/profile.php?id=61563069383023">Official Facebook Page</a></li>
  </ul>

  <hr>

  <div class="mt-footer">
    <b>⭐ Building open models for text, image, and video generation — one checkpoint at a time.</b>
  </div>
  `;

  function mount() {
    if (!document.getElementById("mt-styles")) {
      var styleEl = document.createElement("style");
      styleEl.id = "mt-styles";
      styleEl.textContent = CSS;
      document.head.appendChild(styleEl);
    }

    var root = document.getElementById("mtaqi-readme");
    if (!root) {
      root = document.createElement("div");
      root.id = "mtaqi-readme";
      root.className = "mt-root";
      document.body.appendChild(root);
    }

    root.innerHTML = HTML;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }

  // Manual re-render ke liye:
  window.MTAQI_README = { render: mount };
})();
