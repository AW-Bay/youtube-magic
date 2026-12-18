import { compensateForFirefoxBugs } from './utils';
import Filter from './filter';
import './styles.scss';
import {
  loadFilters,
  loadMinWatchedPercentage,
  loadOptions,
} from '../browser-api';

compensateForFirefoxBugs();

async function main() {
  const filters = await loadFilters();
  const options = await loadOptions();
  const minWatchedPercentage = await loadMinWatchedPercentage();

  new Filter(filters, options, minWatchedPercentage);
}

void main();
