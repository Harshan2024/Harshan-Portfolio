export type GitHubProfile = {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  htmlUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
};

export type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  isPinned?: boolean;
};

export type GitHubStats = {
  totalStars: number;
  totalForks: number;
  topLanguages: string[];
};

export type GitHubPayload = {
  profile: GitHubProfile;
  repositories: GitHubRepository[];
  pinnedRepositories: GitHubRepository[];
  stats: GitHubStats;
};

type GitHubRestUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
};

type GitHubRestRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28"
};

function mapRepository(repo: GitHubRestRepo, pinnedNames = new Set<string>()): GitHubRepository {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    htmlUrl: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    isPinned: pinnedNames.has(repo.name)
  };
}

async function fetchPinnedRepositoryNames(username: string): Promise<Set<string>> {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return new Set();
  }

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      ...headers,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      query: `
        query PinnedRepositories($login: String!) {
          user(login: $login) {
            pinnedItems(first: 6, types: REPOSITORY) {
              nodes {
                ... on Repository {
                  name
                }
              }
            }
          }
        }
      `,
      variables: { login: username }
    }),
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    return new Set();
  }

  const data = (await response.json()) as {
    data?: { user?: { pinnedItems?: { nodes?: Array<{ name?: string }> } } };
  };

  return new Set(
    data.data?.user?.pinnedItems?.nodes
      ?.map((node) => node.name)
      .filter((name): name is string => Boolean(name)) ?? []
  );
}

export async function getGitHubPortfolio(username: string): Promise<GitHubPayload> {
  const [userResponse, repoResponse, pinnedNames] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate: 1800 } }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
      headers,
      next: { revalidate: 1800 }
    }),
    fetchPinnedRepositoryNames(username)
  ]);

  if (!userResponse.ok) {
    throw new Error("GitHub profile could not be loaded.");
  }

  if (!repoResponse.ok) {
    throw new Error("GitHub repositories could not be loaded.");
  }

  const user = (await userResponse.json()) as GitHubRestUser;
  const repos = ((await repoResponse.json()) as GitHubRestRepo[])
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => mapRepository(repo, pinnedNames))
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.stars - a.stars || Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
    });

  const fallbackPinned = repos.slice(0, 3).map((repo) => ({ ...repo, isPinned: true }));
  const pinnedRepositories = repos.filter((repo) => repo.isPinned).slice(0, 6);
  const languageCounts = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] ?? 0) + 1;
    }
    return acc;
  }, {});

  return {
    profile: {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      htmlUrl: user.html_url,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos
    },
    repositories: repos.slice(0, 6),
    pinnedRepositories: pinnedRepositories.length ? pinnedRepositories : fallbackPinned,
    stats: {
      totalStars: repos.reduce((sum, repo) => sum + repo.stars, 0),
      totalForks: repos.reduce((sum, repo) => sum + repo.forks, 0),
      topLanguages: Object.entries(languageCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([language]) => language)
    }
  };
}
