import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ProjectService } from './project';

describe('ProjectService', () => {
  let service: ProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the six aligned projects in priority order', async () => {
    const projects = await firstValueFrom(service.getProjects());
    expect(projects).toBeDefined();
    expect(projects.map((project) => project.links.github)).toEqual([
      'https://github.com/alexcamargos/horizonte_eleitoral',
      'https://github.com/alexcamargos/tcc-credit-union-ews-pearls',
      'https://github.com/alexcamargos/bacen-ifdata-scraper',
      'https://github.com/alexcamargos/margem_eleitoral',
      'https://github.com/alexcamargos/pyFundamentus',
      'https://github.com/alexcamargos/pysgs-bcb'
    ]);

    const bacenProject = projects.find((project) => project.id === 3);
    const margemProject = projects.find((project) => project.id === 4);
    const fundamentusProject = projects.find((project) => project.id === 5);

    expect(bacenProject?.techStack).toContain('dbt');
    expect(margemProject?.links.live).toBe('https://margemeleitoral.streamlit.app/');
    expect(fundamentusProject?.links.live).toBe('https://pypi.org/project/pyfundamentus/');
  });
});
