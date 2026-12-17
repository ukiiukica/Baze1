import { Library } from './library';
import { NpmPackage } from './npm-package';
import { GithubRepository } from './github-repo';

export function isNpmPackage(
  library: Library
): library is NpmPackage {
  return library.getSource() === 'npm';
}

export function isGithubRepository(
  library: Library
): library is GithubRepository {
  return library.getSource() === 'github';
}