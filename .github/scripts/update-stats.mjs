import fs from 'node:fs'
import path from 'node:path'

const token = process.env.GITHUB_TOKEN
const username = process.env.GITHUB_USERNAME || 'UniqueDevJing'

if (!token) {
  throw new Error('GITHUB_TOKEN is required')
}

const query = `
query($login: String!) {
  user(login: $login) {
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC) {
      totalCount
      nodes {
        stargazerCount
      }
    }
    contributionsCollection {
      totalCommitContributions
    }
    pullRequests(states: MERGED) {
      totalCount
    }
  }
}
`

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    'User-Agent': 'UniqueDevJing-Stats-Updater'
  },
  body: JSON.stringify({ query, variables: { login: username } })
})

if (!res.ok) {
  throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`)
}

const json = await res.json()
if (json.errors) {
  throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`)
}

const user = json.data.user
const totalStars = user.repositories.nodes.reduce((sum, r) => sum + r.stargazerCount, 0)
const totalCommits = user.contributionsCollection.totalCommitContributions
const mergedPrs = user.pullRequests.totalCount
const publicRepos = user.repositories.totalCount

function renderSvg({ titleColor, iconColor, labelColor, valueColor }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="195" viewBox="0 0 420 195" fill="none" role="img" aria-label="UniqueDevJing GitHub Stats">
  <style>
    .title { font: 600 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, sans-serif; fill: ${titleColor}; }
    .label { font: 600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, sans-serif; fill: ${labelColor}; }
    .value { font: 700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, sans-serif; fill: ${valueColor}; }
  </style>

  <text x="20" y="34" class="title">胡景晟's GitHub Stats</text>

  <!-- Star -->
  <g transform="translate(20, 62)">
    <path fill="${iconColor}" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/>
    <text x="26" y="13" class="label">Total Stars Earned:</text>
    <text x="240" y="13" class="value">${totalStars}</text>
  </g>

  <!-- Commits -->
  <g transform="translate(20, 94)">
    <path fill="${iconColor}" d="M1.643 3.143.427 1.927A.25.25 0 0 0 0 2.104V5.75c0 .138.112.25.25.25h3.646a.25.25 0 0 0 .177-.427L2.715 4.215a6.5 6.5 0 1 1-1.18 4.458.75.75 0 1 0-1.493.154 8.001 8.001 0 1 0 1.6-5.684ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z"/>
    <text x="26" y="13" class="label">Total Commits (last year):</text>
    <text x="240" y="13" class="value">${totalCommits}</text>
  </g>

  <!-- Merged PRs -->
  <g transform="translate(20, 126)">
    <path fill="${iconColor}" d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"/>
    <text x="26" y="13" class="label">Merged Pull Requests:</text>
    <text x="240" y="13" class="value">${mergedPrs}</text>
  </g>

  <!-- Public Repos -->
  <g transform="translate(20, 158)">
    <path fill="${iconColor}" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
    <text x="26" y="13" class="label">Public Repositories:</text>
    <text x="240" y="13" class="value">${publicRepos}</text>
  </g>
</svg>
`
}

const outDir = path.resolve('assets')
fs.mkdirSync(outDir, { recursive: true })

fs.writeFileSync(
  path.join(outDir, 'stats-dark.svg'),
  renderSvg({
    titleColor: '#58a6ff',
    iconColor: '#58a6ff',
    labelColor: '#c9d1d9',
    valueColor: '#f0f6fc'
  }),
  'utf8'
)

fs.writeFileSync(
  path.join(outDir, 'stats-light.svg'),
  renderSvg({
    titleColor: '#0969da',
    iconColor: '#0969da',
    labelColor: '#24292f',
    valueColor: '#1f2328'
  }),
  'utf8'
)

console.log(`Updated stats SVGs: stars=${totalStars}, commits=${totalCommits}, mergedPrs=${mergedPrs}, publicRepos=${publicRepos}`)
