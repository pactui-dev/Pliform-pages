/**
 * What can be downloaded. Nothing has been published yet, so there is no version and no file has an address:
 * the download page says so instead of linking to nothing. After a release, fill in `version` and the addresses;
 * the buttons appear by themselves.
 */
export const release = {
  version: null,
  files: {
    windows: null,
    linux: null,
  },
  /** Where the source is, once people can read it. Docker and running from source need it. */
  source: null,
};
