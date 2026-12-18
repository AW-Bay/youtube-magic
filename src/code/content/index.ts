import { compensateForFirefoxBugs } from './utils';
import Filter from './filter';
import { loadFilters, loadMinWatchedPercentage } from '../browser-api';

compensateForFirefoxBugs();

async function main() {
  const filters = await loadFilters();
  const minWatchedPercentage = await loadMinWatchedPercentage();

  new Filter(filters, minWatchedPercentage);
}

void main();
