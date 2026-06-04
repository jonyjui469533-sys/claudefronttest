import { getActiveEraId } from './getActiveEraId';

describe('getActiveEraId', () => {
  it('returns the era whose top has been crossed most recently', () => {
    const offsets = [
      { id: 'narodnaya-volya', top: 0 },
      { id: 'lenin', top: 600 },
      { id: 'stalin', top: 1200 },
    ];

    expect(getActiveEraId(10, offsets)).toBe('narodnaya-volya');
    expect(getActiveEraId(750, offsets)).toBe('lenin');
    expect(getActiveEraId(1600, offsets)).toBe('stalin');
  });
});
