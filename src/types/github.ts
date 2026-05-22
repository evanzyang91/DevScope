export interface Language {
    name: string;
    color: string | null;
}

export interface LanguageEdge {
    size: number;
    node: Language;
}

export interface Repository {
    id: string;
    name: string;
    nameWithOwner: string;
    description: string | null;
    url: string;
    stargazerCount: number;
    forkCount: number;
    isPrivate: boolean;
    updatedAt: string;
    primaryLanguage: Language | null;
    languages: LanguageEdge[];
    openIssuesCount: number;
    topics: string[];
}

export interface GithubUser {
  id: string;
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  followersCount: number;
  followingCount: number;
  repositoriesCount: number;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
  weekday: number;
}

export interface ContributionWeek {
  firstDay: string;
  contributionDays: ContributionDay[];
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export type SearchResult =
  | { __typename: "Repository"; node: Repository }
  | { __typename: "User"; node: GithubUser };

