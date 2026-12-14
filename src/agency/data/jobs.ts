// Open roles shown on the Candidates page (src/agency/pages/candidates.astro).
// To add a role, copy one { ... } block, paste it into the list and change the text.
// To remove a role, delete its whole { ... } block.

export interface Job {
  title: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  opportunity: string[];
  own: string[];
  bring: string[];
}

const consultingFirm = 'Leading global management consulting firm';

export const jobs: Job[] = [
  {
    title: 'Principal Full Stack Engineer',
    company: consultingFirm,
    location: 'Remote U.S. or hybrid, Midtown NYC',
    type: '12-month contract · W2, 1099 or C2C',
    summary:
      'Own internal products end to end, from architecture to shipped code. You will modernise legacy products and build AI features on React, C# and Python in an Azure environment.',
    opportunity: [
      'We’re partnering with a leading global management consulting firm that advises C-suite leaders on their most complex problems. Its internal platform and product group builds and runs the 30+ products its consultants use. Some of those products are legacy and need to be modernized, some are adding AI features and tooling, and the rest are new products built from AI use cases that are still being defined.',
      'This role owns products end to end, from the architecture to the code that ships. The firm is hiring Principal Engineers first and building teams around them, so you’d come in early and set the standards everyone else follows. Your users are senior partners, and they notice when things break. Documentation won’t always exist, and when it does, you’ll probably be the one improving it. A separate platform team owns infrastructure, so your focus stays on the products.',
      'Expect 70-80% hands-on engineering, with the rest on architecture and tech leadership. The stack is React, C#, and Python in a Microsoft/Azure shop, and the team uses AI tools daily. The role is internal facing with no travel, and it’s open to remote within the U.S. or hybrid in Midtown NYC. It’s a 12-month contract (W2, 1099, or C2C) with a strong likelihood of extension.',
    ],
    own: [
      'Take a product and run it. Design, build, test, deploy, and maintain features across React front ends and C# and Python back ends, without waiting for a ticket to tell you what’s next.',
      'Modernize legacy products. Set the target architecture and migration path, and keep the product stable for partners while you get it there.',
      'Set architecture direction across the portfolio: shared libraries, reusable components, engineering standards, and governance that teams adopt without hand-holding.',
      'Build AI features into existing products and help turn early AI use cases into new ones, working closely with product managers.',
      'Lead major technical decisions through written trade-off docs, give stakeholders clear visibility into engineering costs and SLAs, and mentor 5-7 senior engineers. You’ll also champion AI-assisted development and modern engineering practices across the org.',
    ],
    bring: [
      '15+ years as a software engineer or architect, including standing up an architecture hands-on and driving its adoption across an organization. Experience in consulting or professional services preferred.',
      'Deep full stack expertise with React and C#/.NET, plus working Python. Azure experience required.',
      'A track record of modernizing legacy applications in production, not just greenfield work.',
      'Experience shipping AI or LLM features into production applications preferred. You should already be using AI coding tools daily.',
      'DevSecOps habits and hands-on CI/CD and Infrastructure as Code experience. You’ll work with the infrastructure team, but you won’t own it.',
      'Proven engineering leadership: leading teams, mentoring senior engineers, and getting cross-functional groups moving in the same direction.',
      'Strong written and verbal communication, including with executives. You give the answer first and add detail when asked.',
      'Comfort working in Agile, cross-functional product teams.',
    ],
  },
  {
    title: 'Principal AI Engineer',
    company: consultingFirm,
    location: 'Remote U.S. or hybrid, Midtown NYC',
    type: '12-month contract · W2, 1099 or C2C',
    summary:
      'Own how AI is built across a portfolio of 30+ internal products. You will train, fine-tune and evaluate models, and lead AI architecture, security and evaluation.',
    opportunity: [
      'We’re partnering with a leading global management consulting firm that advises C-suite leaders on their most complex problems. Its internal platform and product group builds and runs the 30+ products its consultants use, and AI is now going into all of them. Existing products are adding AI features, and new products are being built from AI use cases that are still being defined.',
      'This role owns how AI gets built across that portfolio, and you’ll build much of it yourself. The firm is hiring Principal Engineers first and building teams around them, so you’d come in early and set the patterns everyone else follows. Your users are senior partners who have little patience for AI that demos well and breaks in production. A separate platform team owns infrastructure, so your focus stays on the AI itself.',
      'Expect 70-80% hands-on engineering, with the rest on architecture and mentoring. The role is internal facing with no travel, and it’s open to remote within the U.S. or hybrid in Midtown NYC. It’s a 12-month contract (W2, 1099, or C2C) with a strong likelihood of extension.',
    ],
    own: [
      'Build and ship ML and LLM capabilities into existing products, and help turn early AI use cases into new products. This means training, fine-tuning, and evaluating models, not just prompting them.',
      'Set the AI architecture: reusable service scaffolding, model gateway and interface patterns, and multi-tenant LLM services with enforced data boundaries between engagements.',
      'Own AI security from the start. That covers prompt injection defenses, prompt data classification, model supply chain risk, and agent governance (permissions, code execution controls, access to internal systems, human-in-the-loop). You’ll partner with Security, Legal, and Compliance on SOC2/ISO-aligned controls and vendor DPA requirements.',
      'Build the evaluation and monitoring layer: model evaluation rubrics, regression testing for models and prompts, production-readiness criteria, and quality monitoring that teams adopt without hand-holding.',
      'Lead major AI decisions through written trade-off docs, advise senior stakeholders on AI risk, mentor 5-7 senior engineers, and work closely with product managers. You’ll also champion AI-assisted development practices across the engineering org.',
    ],
    bring: [
      '15+ years in software engineering, ML, or data science, including production ML and LLM systems you built, trained, and shipped. Experience applying AI in consulting or professional services preferred.',
      'Deep Python and ML framework expertise (PyTorch, TensorFlow, Hugging Face), including training and fine-tuning, plus experience deploying models to public cloud. Azure required.',
      'Production experience designing and running multi-tenant AI services and LLM integrations: RAG, retrieval, model routing, and managing latency and cost. Familiarity with AI gateway patterns and emerging integration protocols (MCP, etc.) preferred.',
      'Hands-on model evaluation: offline and online evals, golden datasets, LLM-as-judge with calibration, and production quality monitoring. MLOps tooling experience preferred.',
      'Substantive AI/LLM security experience: prompt injection, data boundary enforcement, model supply chain risk, AI threat modeling, and sandboxing agents. Experience defining AI controls for SOC2 or ISO 27001 preferred.',
      'Microservices architecture experience: decomposing monoliths, defining service contracts, and CI/CD for distributed systems. You should be comfortable with Docker, but you won’t own the infrastructure.',
      'Solid engineering habits around testing, code review, and releases. Go or TypeScript is a plus.',
      'Strong written and verbal communication, including with executives. You give the answer first and add detail when asked. Open-source contributions, publications, or a track record of internal docs and workshops preferred.',
      'Comfort working in Agile, cross-functional product teams.',
    ],
  },
  {
    title: 'Principal Platform Engineer (Infrastructure)',
    company: consultingFirm,
    location: 'Remote U.S. · New York, NY',
    type: 'Contract',
    summary:
      'Build and run the foundation of an AI-native development platform. The work covers infrastructure as code, CI/CD, multi-tenant Kubernetes, Azure identity and networking, security controls and observability.',
    opportunity: [
      'We’re partnering with a leading global management consulting firm that advises C-suite leaders on their most complex problems. The firm is building an AI-native development platform that standardizes how code is generated, checked, secured, shipped, and monitored, so AI-assisted product development is safe and repeatable across its portfolio.',
      'This role builds and runs the foundation every product on that platform inherits: infrastructure as code, delivery pipelines, runtime, identity and networking, security controls, telemetry, and the packaged dev environment that carries the AI-assisted engineering tooling. Leadership here comes through the work, not a title. Success is measured by what other engineers can pick up and use without hand-holding.',
      'Expect mostly hands-on engineering with real ownership and autonomy.',
    ],
    own: [
      'Build the platform runtime: one container-orchestrated runtime, strong isolation between client engagements, and versioned infrastructure as code where environments are created by merging a PR and destroyed by deleting it, with proof nothing gets left behind.',
      'Design identity and networking as a credential-free system on Azure, with one identity per engagement, just-in-time audited access, and separate internal and external edges, plus built-in alerting, SLOs, fault injection, and per-engagement cost tracking (AI spend included).',
      'Own shared CI/CD and the gate framework behind it, so quality, security, and AI-governance checks block on failure, and compliance evidence (scanning, signed artifacts, SBOMs, SOC2/ISO 27001) comes out of every build automatically.',
      'Package the AI-assisted dev environment as a real product with hard sandbox boundaries for coding agents, and run the platform by developer outcomes like setup time, pipeline speed, gate false positives, and adoption.',
      'Build the spikes and proofs of concept behind major architecture decisions, write decision records, review designs and PRs, and help product teams migrate onto the platform.',
    ],
    bring: [
      '15+ years (Principal) or 10+ years (Staff) in software, platform, or infrastructure engineering, with a track record of building platform work end to end as the engineer who built it, not supported it. Platform work for consulting or professional services firms, including client isolation and data residency, preferred.',
      'Fleet-scale infrastructure as code with Terraform or OpenTofu, plus Terragrunt or similar: module design, remote state, multi-environment layouts.',
      'Production experience running multi-tenant Kubernetes, including GitOps, network and admission policies, workload identity, and tenant isolation. vcluster or Crossplane preferred.',
      'CI/CD built as a shared platform (GitHub Actions or similar), with reusable workflows, org-wide branch protection, and enforced gates. Developer portal experience (Backstage, Port) preferred.',
      'Hands-on Azure identity and network security: Entra ID, managed identities and workload identity federation, Azure RBAC, VNets, Private Link, WAF, DNS. AWS or GCP experience, and certifications such as Azure Solutions Architect, CKA/CKS, or CISSP, preferred.',
      'Security and compliance automation: scanners like Snyk, Checkov, or Trivy; policy engines like OPA, Kyverno, or Azure Policy; supply chain controls (signing, provenance, SBOM); SOC2 and ISO 27001 evidence. Experience sandboxing AI coding tools (Claude Code, Copilot, etc.) preferred.',
      'Production observability with OpenTelemetry or similar: collector design, SLOs and error budgets, alert routing, incident response, fault injection. FinOps experience (cost allocation, showback, optimization) preferred.',
      'Real application development experience in Go, Python, or TypeScript, plus solid habits around testing, code review, trunk-based development, and releases. Comfortable working across frontend, backend, and data layers.',
      'Uses AI coding tools daily and defaults to automating repetitive work, shipping in iterations instead of big-bang projects.',
      'Strong written and verbal communication with both technical and non-technical audiences. A track record of teaching through internal docs, workshops, or engineering communities preferred.',
      'Comfort working in Agile, cross-functional product teams.',
    ],
  },
];
