export enum FilterNames {
  Watched = 'watched',
  MembersOnly = 'membersOnly',
}

export type Filters = Record<FilterNames, boolean>;
