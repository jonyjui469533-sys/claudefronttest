import { chronicle } from './chronicle';

describe('chronicle content', () => {
  it('contains the three approved eras in order', () => {
    expect(chronicle.eras.map((era) => era.id)).toEqual([
      'narodnaya-volya',
      'lenin',
      'stalin',
    ]);
  });

  it('provides at least three events for each era', () => {
    chronicle.eras.forEach((era) => {
      expect(era.events.length).toBeGreaterThanOrEqual(3);
    });
  });
});
