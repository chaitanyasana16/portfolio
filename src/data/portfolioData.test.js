import { describe, expect, it } from 'vitest';
import { portfolioData } from './portfolioData';

describe('portfolioData integrity', () => {
  it('contains profile details and contact info', () => {
    expect(portfolioData.profile.name).toBeTruthy();
    expect(portfolioData.profile.contact.email).toContain('@');
  });

  it('includes all 4 required services with deliverables and tools', () => {
    expect(portfolioData.services.length).toBe(4);
    for (const service of portfolioData.services) {
      expect(service.deliverables.length).toBeGreaterThan(0);
      expect(service.tools.length).toBeGreaterThan(0);
    }
  });

  it('includes at least one real-time project and one architecture/DevOps project', () => {
    const hasRealTime = portfolioData.projects.some((p) => p.isRealTime);
    const hasArchitecture = portfolioData.projects.some((p) => p.hasArchitecture);
    expect(hasRealTime).toBe(true);
    expect(hasArchitecture).toBe(true);
  });

  it('uses honest proficiency labels without fake percentages', () => {
    const allowed = new Set(['Beginner', 'Intermediate', 'Advanced']);
    for (const group of portfolioData.skillGroups) {
      for (const skill of group.skills) {
        expect(allowed.has(skill.level)).toBe(true);
      }
    }
  });
});
