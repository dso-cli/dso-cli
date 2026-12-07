import { defineConfig } from 'vitepress'

const base = process.env.GITHUB_ACTIONS ? '/dso-cli/' : '/'

export default defineConfig({
  title: 'DSO - DevSecOps Oracle',
  description: 'A DevSecOps CLI assistant powered by local AI',
  appearance: 'dark',
  base,
  // localhost URLs in the guides point to the locally running web UI.
  ignoreDeadLinks: 'localhostLinks',
  
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}icons/lock.svg` }],
    ['meta', { name: 'author', content: 'Ismail MOUYAHADA' }]
  ],

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/' },
      { text: 'Tools', link: '/tools/' },
      { text: 'Commands', link: '/commands/' },
      { text: 'Configuration', link: '/configuration/' },
      { text: 'Examples', link: '/examples/' },
      { text: 'API', link: '/CLI_API_DOCUMENTATION' },
      { text: 'GitHub', link: 'https://github.com/dso-cli/dso-cli' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/' },
            { text: 'Installation', link: '/guide/installation' },
            { text: 'Quick Start', link: '/guide/getting-started' }
          ]
        },
        {
          text: 'Features',
          items: [
            { text: 'Architecture', link: '/guide/architecture' },
            { text: 'Domain model', link: '/guide/modeling' },
            { text: 'Scanners', link: '/guide/scanners' },
            { text: 'Interactive UI', link: '/guide/interactive-ui' },
            { text: 'Web Interface', link: '/guide/web-interface' },
            { text: 'Ollama Integration', link: '/guide/ollama' }
          ]
        },
        {
          text: 'Roadmap',
          items: [
            { text: 'Future Plans', link: '/guide/roadmap' }
          ]
        }
      ],
      '/tools/': [
        {
          text: 'Catalog',
          items: [
            { text: 'All tools', link: '/tools/' },
            { text: 'Scan pipeline', link: '/guide/scanners' },
            { text: 'Domain model', link: '/guide/modeling' }
          ]
        },
        {
          text: 'SAST',
          items: [
            { text: 'Trivy', link: '/tools/trivy' },
            { text: 'Semgrep', link: '/tools/semgrep' },
            { text: 'Bandit', link: '/tools/bandit' },
            { text: 'ESLint', link: '/tools/eslint' },
            { text: 'Gosec', link: '/tools/gosec' },
            { text: 'Brakeman', link: '/tools/brakeman' }
          ]
        },
        {
          text: 'Dependencies',
          items: [
            { text: 'Grype', link: '/tools/grype' },
            { text: 'Snyk', link: '/tools/snyk' },
            { text: 'Dependency-Check', link: '/tools/dependency-check' },
            { text: 'npm', link: '/tools/npm' },
            { text: 'pip-audit', link: '/tools/pip-audit' }
          ]
        },
        {
          text: 'Secrets',
          items: [
            { text: 'Gitleaks', link: '/tools/gitleaks' },
            { text: 'TruffleHog', link: '/tools/trufflehog' },
            { text: 'detect-secrets', link: '/tools/detect-secrets' }
          ]
        },
        {
          text: 'IaC and containers',
          items: [
            { text: 'tfsec', link: '/tools/tfsec' },
            { text: 'Checkov', link: '/tools/checkov' },
            { text: 'Terrascan', link: '/tools/terrascan' },
            { text: 'Kics', link: '/tools/kics' },
            { text: 'Hadolint', link: '/tools/hadolint' },
            { text: 'Docker Bench', link: '/tools/docker-bench' }
          ]
        },
        {
          text: 'SBOM and policy',
          items: [
            { text: 'Syft', link: '/tools/syft' },
            { text: 'OPA', link: '/tools/opa' }
          ]
        }
      ],
      '/commands/': [
        {
          text: 'Commands',
          items: [
            { text: 'Overview', link: '/commands/' },
            { text: 'audit', link: '/commands/audit' },
            { text: 'check', link: '/commands/check' },
            { text: 'fix', link: '/commands/fix' },
            { text: 'why', link: '/commands/why' },
            { text: 'pr', link: '/commands/pr' },
            { text: 'tools', link: '/commands/tools' },
            { text: 'watch', link: '/commands/watch' },
            { text: 'policy', link: '/commands/policy' },
            { text: 'sbom', link: '/commands/sbom' },
            { text: 'ci', link: '/commands/ci' }
          ]
        }
      ],
      '/configuration/': [
        {
          text: 'Configuration',
          items: [
            { text: 'Overview', link: '/configuration/' },
            { text: 'Ollama', link: '/guide/ollama' },
            { text: 'Installation', link: '/guide/installation' }
          ]
        }
      ],
      '/examples/': [
        {
          text: 'Examples',
          items: [
            { text: 'Usage examples', link: '/examples/' },
            { text: 'Commands', link: '/commands/' },
            { text: 'Web interface', link: '/guide/web-interface' }
          ]
        }
      ]
    },

    footer: {
      message: 'Contact: <a href="https://www.linkedin.com/in/ismail-mouyahada">LinkedIn</a>',
      copyright: '© 2024-2026 Ismail MOUYAHADA · MIT License'
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/dso-cli/dso-cli' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/ismail-mouyahada' }
    ],

    editLink: {
      pattern: 'https://github.com/dso-cli/dso-cli/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    lastUpdated: {
      text: 'Last updated',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    }
  },

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    codeTheme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: true
  }
})

