import { Component, inject, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ProjectService } from '../../core/services/project';
import { ProjectCardComponent } from '../../components/project-card/project-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, TranslateModule, ProjectCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private projectService = inject(ProjectService);
  private translate = inject(TranslateService);
  private readonly activeLang = signal(
    this.translate.currentLang || this.translate.defaultLang || 'en'
  );

  readonly resumeUrl = computed(() => {
    const lang = this.activeLang() === 'pt' ? 'pt' : 'en';
    return `https://alcamargos.com/curriculo/?lang=${lang}`;
  });

  projects = toSignal(this.projectService.getProjects(), { initialValue: [] });

  constructor() {
    this.translate.onLangChange
      .pipe(takeUntilDestroyed())
      .subscribe((event) => {
        this.activeLang.set(event.lang);
      });
  }

  readonly impactHighlights = [
    {
      value: '+10%',
      label: 'ABOUT_SECTION.IMPACT.ACQUISITION_LABEL',
      description: 'ABOUT_SECTION.IMPACT.ACQUISITION_DESC'
    },
    {
      value: '-90%',
      label: 'ABOUT_SECTION.IMPACT.AUTOMATION_LABEL',
      description: 'ABOUT_SECTION.IMPACT.AUTOMATION_DESC'
    },
    {
      value: '4h → 30m',
      label: 'ABOUT_SECTION.IMPACT.COMPLIANCE_LABEL',
      description: 'ABOUT_SECTION.IMPACT.COMPLIANCE_DESC'
    }
  ];

  skills = [
    {
      category: 'SKILLS.DS_ML',
      colorClass: 'text-emerald-700 dark:text-emerald-400',
      bgClass: 'bg-emerald-500',
      icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
      items: [
        {
          name: 'SKILLS.SUB.LIBRARIES',
          tags: ['Python', 'Scikit-learn', 'XGBoost', 'Statsmodels', 'SciPy', 'NumPy', 'SHAP (XAI)', 'Optuna']
        },
        {
          name: 'SKILLS.SUB.MODELING_VALIDATION',
          tags: [
            'SKILLS.TAGS.TIME_SERIES',
            'SKILLS.TAGS.BAYESIAN_MRP',
            'SKILLS.TAGS.MONTE_CARLO',
            'SKILLS.TAGS.TEMPORAL_VALIDATION'
          ]
        }
      ]
    },
    {
      category: 'SKILLS.ENGINEERING_ARCH',
      colorClass: 'text-sky-700 dark:text-sky-400',
      bgClass: 'bg-sky-500',
      icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
      items: [
        {
          name: 'SKILLS.SUB.PIPELINES_STORAGE',
          tags: ['SQL', 'ETL / ELT', 'Polars', 'DuckDB', 'dbt', 'Pandas', 'PyArrow / Parquet', 'SKILLS.TAGS.STAR_SCHEMA']
        },
        {
          name: 'SKILLS.SUB.QUALITY_APIS',
          tags: ['Pydantic', 'Pandera', 'FastAPI', 'Selenium', 'Git / GitHub']
        }
      ]
    },
    {
      category: 'SKILLS.BI_VIZ',
      colorClass: 'text-amber-700 dark:text-amber-400',
      bgClass: 'bg-amber-500',
      icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z',
      items: [
        {
          name: 'SKILLS.SUB.BI_AUTOMATION',
          tags: ['Power BI', 'DAX', 'Power Query (M)', 'Power Automate', 'Excel / VBA', 'IBM Cognos Analytics', 'Tableau']
        },
        {
          name: 'SKILLS.SUB.VISUAL_ANALYTICS',
          tags: ['Streamlit', 'Plotly', 'SKILLS.TAGS.DATA_STORYTELLING', 'SKILLS.TAGS.KPIS_OKRS']
        }
      ]
    },
    {
      category: 'SKILLS.QUALITY_GOVERNANCE',
      colorClass: 'text-purple-600 dark:text-purple-400',
      bgClass: 'bg-purple-500',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      items: [
        {
          name: 'SKILLS.SUB.ENGINEERING_PRACTICES',
          tags: ['Pytest', 'Mypy', 'GNU/Linux', 'Scrum & Kanban']
        },
        {
          name: 'SKILLS.SUB.GOVERNANCE_DOMAIN',
          tags: [
            'SKILLS.TAGS.LGPD',
            'SKILLS.TAGS.RISK_CONTROLS',
            'SKILLS.TAGS.BACEN_COSIF',
            'SKILLS.TAGS.ECON_FIN_ANALYSIS'
          ]
        }
      ]
    }
  ];

  education = [
    {
      degree: 'EDUCATION.MBA_DS',
      school: 'EDUCATION.USP',
      year: '2027',
      status: 'Forecast'
    },
    {
      degree: 'EDUCATION.POS_STATS',
      school: 'EDUCATION.ANHANGUERA',
      year: '2025',
      status: 'Completed'
    },
    {
      degree: 'EDUCATION.MBA_BI',
      school: 'EDUCATION.ANHANGUERA',
      year: '2024',
      status: 'Completed'
    },
    {
      degree: 'EDUCATION.BSC_ECON',
      school: 'EDUCATION.UNICESUMAR',
      year: '2024',
      status: 'Completed'
    },
    {
      degree: 'EDUCATION.BSC_ADMIN',
      school: 'EDUCATION.UNINTER',
      year: '2016',
      status: 'Completed'
    }
  ];
}
