import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Copy,
  FileCheck2,
  Play,
  ShieldAlert,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import {
  allFreeLessons,
  analystLoopSteps,
  courseModules,
  findLessonBySlug,
  type CourseLesson,
} from '../data/course';

type StudyTab = 'problema' | 'auditoria' | 'prompt';
type FilterMode = 'all' | 'blog' | 'pending';

const STORAGE_KEY = 'oficio-curso-gratuito-progresso-v1';

const publishedArticleLessonCount = allFreeLessons.filter(
  (lesson) => lesson.article.status === 'published',
).length;

export default function Course() {
  const [activeSlug, setActiveSlug] = useState<string>(allFreeLessons[0].slug);
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<StudyTab>('problema');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [openModuleIds, setOpenModuleIds] = useState<string[]>([
    courseModules[0].id,
    courseModules[1].id,
    courseModules[2].id,
  ]);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompletedSlugs(parsed.filter((item): item is string => typeof item === 'string'));
        }
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get('aula');
    if (requestedSlug) {
      const matched = allFreeLessons.find((item) => item.slug === requestedSlug);
      if (matched) {
        setActiveSlug(matched.slug);
        setOpenModuleIds((prev) => (prev.includes(matched.moduleId) ? prev : [...prev, matched.moduleId]));
      }
    }
  }, []);

  const lesson = findLessonBySlug(activeSlug);
  const lessonIndex = allFreeLessons.findIndex((item) => item.slug === lesson.slug);
  const previousLesson = lessonIndex > 0 ? allFreeLessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < allFreeLessons.length - 1 ? allFreeLessons[lessonIndex + 1] : null;

  const completedSet = new Set(completedSlugs);
  const isCompleted = completedSet.has(lesson.slug);
  const totalLessons = allFreeLessons.length;
  const completedCount = allFreeLessons.filter((item) => completedSet.has(item.slug)).length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);

  function selectLesson(slug: string) {
    const target = findLessonBySlug(slug);
    setActiveSlug(target.slug);
    setCopiedPrompt(false);
    setOpenModuleIds((prev) => (prev.includes(target.moduleId) ? prev : [...prev, target.moduleId]));

    if (typeof window !== 'undefined') {
      const nextUrl = `/curso/?aula=${encodeURIComponent(target.slug)}`;
      window.history.replaceState(null, '', nextUrl);
      if (window.innerWidth <= 980) {
        document.getElementById('player-aula')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function toggleComplete(slug: string) {
    setCompletedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  }

  function toggleModule(moduleId: string) {
    setOpenModuleIds((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId],
    );
  }

  function toggleChecklistItem(lessonSlug: string, idx: number) {
    const key = `${lessonSlug}-${idx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  async function handleCopyPrompt() {
    try {
      await navigator.clipboard.writeText(lesson.promptTemplate);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      setCopiedPrompt(false);
    }
  }

  function lessonMatchesFilter(item: CourseLesson): boolean {
    if (filterMode === 'blog') return item.article.status === 'published';
    if (filterMode === 'pending') return !completedSet.has(item.slug);
    return true;
  }

  return (
    <>
      <header className="course-hero">
        <div className="shell course-hero-grid">
          <div>
            <p className="eyebrow">Trilha gratuita aberta · Protótipo conectado ao blog</p>
            <h1>Formação Analista de Dados na Era da IA</h1>
            <blockquote className="course-thesis">
              “A IA escreve o código; o analista define o problema, lê, audita e responde pelo resultado.”
            </blockquote>
            <div className="course-meta-pills">
              <span className="mono">{courseModules.length} módulos · {totalLessons} videoaulas gratuitas</span>
              <span className="mono">{publishedArticleLessonCount} aulas conectadas a artigos do blog</span>
              <span className="mono">Protótipo com aulas do Curso em Vídeo (YouTube)</span>
            </div>
          </div>

          <aside className="course-hero-status" aria-label="Progresso na trilha gratuita">
            <div className="course-status-head">
              <span className="eyebrow">Seu avanço na trilha</span>
              <span className="mono">{completedCount}/{totalLessons} ({progressPct}%)</span>
            </div>
            <div
              className="course-progress-track"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso nas aulas gratuitas"
            >
              <span className="course-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <p className="course-status-note">
              Aula em foco: <strong>{String(lesson.order).padStart(2, '0')}</strong> · {lesson.title}
            </p>
            <div className="course-status-actions">
              <a className="button" href="#player-aula">
                {completedCount > 0 ? 'Continuar aula atual' : 'Começar pela aula 01'}
              </a>
              <a className="text-link" href="/blog/">
                Explorar artigos no blog <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </header>

      <section id="player-aula" className="course-platform-section" aria-label="Ambiente de aulas gratuitas">
        <div className="shell course-workspace">
          <div className="course-stage">
            <div className="course-stage-bar">
              <span className="mono">{lesson.moduleCode} · {lesson.moduleTitle}</span>
              <div className="course-stage-meta">
                <span className="mono">Aula {String(lesson.order).padStart(2, '0')}/{totalLessons} · {lesson.duration}</span>
                <span className="course-proto-badge mono">Vídeo protótipo: Curso em Vídeo</span>
              </div>
            </div>

            <div className="course-video-frame">
              <iframe
                key={lesson.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0`}
                title={`${lesson.title} — vídeo protótipo ${lesson.prototypeSourceTitle}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="course-lesson-head">
              <div>
                <h2>{lesson.title}</h2>
                <p className="course-lesson-objective">{lesson.objective}</p>
                <p className="course-video-credit mono">
                  Protótipo usando aula pública: {lesson.prototypeSourceTitle} (YouTube)
                </p>
              </div>
              <div className="course-lesson-actions">
                <button
                  type="button"
                  className={`button ${isCompleted ? 'button-done' : 'button-secondary'}`}
                  aria-pressed={isCompleted}
                  onClick={() => toggleComplete(lesson.slug)}
                >
                  {isCompleted ? <CheckCircle2 size={17} aria-hidden="true" /> : <Check size={17} aria-hidden="true" />}
                  {isCompleted ? 'Aula concluída' : 'Marcar como concluída'}
                </button>
                <div className="course-nav-pair">
                  <button
                    type="button"
                    className="button button-secondary"
                    disabled={!previousLesson}
                    onClick={() => previousLesson && selectLesson(previousLesson.slug)}
                  >
                    <ArrowLeft size={16} aria-hidden="true" /> Anterior
                  </button>
                  <button
                    type="button"
                    className="button"
                    disabled={!nextLesson}
                    onClick={() => nextLesson && selectLesson(nextLesson.slug)}
                  >
                    Próxima aula <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <aside
              className={`course-blog-bridge ${lesson.article.status === 'published' ? 'is-published' : 'is-planned'}`}
              aria-label="Artigo conectado no blog"
            >
              <div className="course-bridge-copy">
                <div className="course-bridge-tags">
                  <span className={`course-bridge-badge mono ${lesson.article.status === 'published' ? 'is-live' : ''}`}>
                    {lesson.article.status === 'published' ? 'Artigo publicado no blog' : 'Próximo artigo em pauta'}
                  </span>
                  <span className="mono">{lesson.article.category} · {lesson.article.readTime} de leitura</span>
                </div>
                <h3>{lesson.article.title}</h3>
                <p>{lesson.article.summary}</p>
              </div>
              <div className="course-bridge-cta">
                {lesson.article.status === 'published' ? (
                  <a className="button" href={lesson.article.href}>
                    <BookOpen size={17} aria-hidden="true" /> Ler solução completa no blog
                  </a>
                ) : (
                  <a className="button button-secondary" href="/blog/">
                    <BookOpen size={17} aria-hidden="true" /> Ver artigos publicados no blog
                  </a>
                )}
              </div>
            </aside>

            <div className="course-study-panel">
              <div className="course-tabs" role="tablist" aria-label="Material complementar da aula">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'problema'}
                  className="course-tab"
                  onClick={() => setActiveTab('problema')}
                >
                  <Sparkles size={15} aria-hidden="true" /> Problema real &amp; resumo
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'auditoria'}
                  className="course-tab"
                  onClick={() => setActiveTab('auditoria')}
                >
                  <FileCheck2 size={15} aria-hidden="true" /> Checklist de auditoria
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'prompt'}
                  className="course-tab"
                  onClick={() => setActiveTab('prompt')}
                >
                  <Terminal size={15} aria-hidden="true" /> Prompt técnico seguro
                </button>
              </div>

              {activeTab === 'problema' && (
                <div className="course-tab-panel" role="tabpanel">
                  <div className="course-problem-callout">
                    <span className="eyebrow">Problema real no trabalho</span>
                    <p>{lesson.realProblem}</p>
                  </div>
                  <h3>O que você aprende a fazer nesta aula</h3>
                  <ul className="course-takeaways">
                    {lesson.takeaways.map((item) => (
                      <li key={item}>
                        <Check size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="course-practice-box">
                    <span className="mono">Prática rápida sugerida</span>
                    <p>{lesson.practiceTask}</p>
                  </div>
                </div>
              )}

              {activeTab === 'auditoria' && (
                <div className="course-tab-panel" role="tabpanel">
                  <p className="course-audit-intro">
                    Antes de confiar no código ou número gerado pela IA, marque os pontos de conferência abaixo:
                  </p>
                  <ul className="course-checklist">
                    {lesson.auditChecklist.map((check, idx) => {
                      const key = `${lesson.slug}-${idx}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={key}>
                          <label className={checked ? 'is-checked' : undefined}>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(lesson.slug, idx)}
                            />
                            <span>{check}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {activeTab === 'prompt' && (
                <div className="course-tab-panel" role="tabpanel">
                  <div className="course-lgpd-note">
                    <ShieldAlert size={18} aria-hidden="true" />
                    <p>
                      <strong>Regra de sigilo (LGPD):</strong> nunca cole dados reais de clientes, salários ou faturamento em chats públicos — envie apenas <em>schema</em> e amostra sintética.
                    </p>
                  </div>
                  <div className="course-prompt-box">
                    <div className="course-prompt-bar">
                      <span className="mono">Template de prompt · {lesson.moduleCode}</span>
                      <button type="button" className="course-copy-btn" onClick={handleCopyPrompt}>
                        <Copy size={14} aria-hidden="true" />
                        {copiedPrompt ? 'Prompt copiado!' : 'Copiar prompt'}
                      </button>
                    </div>
                    <pre><code>{lesson.promptTemplate}</code></pre>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="course-sidebar" aria-label="Grade da trilha gratuita">
            <div className="course-sidebar-head">
              <div>
                <p className="eyebrow">Grade gratuita</p>
                <h2>{courseModules.length} módulos · {totalLessons} aulas</h2>
              </div>
              <span className="mono">{completedCount}/{totalLessons}</span>
            </div>

            <div className="course-progress-track" aria-hidden="true">
              <span className="course-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <div className="course-filter-row" role="group" aria-label="Filtrar aulas da grade">
              <button
                type="button"
                className="course-filter-chip"
                aria-pressed={filterMode === 'all'}
                onClick={() => setFilterMode('all')}
              >
                Todas ({totalLessons})
              </button>
              <button
                type="button"
                className="course-filter-chip"
                aria-pressed={filterMode === 'blog'}
                onClick={() => setFilterMode('blog')}
              >
                Com artigo no blog ({publishedArticleLessonCount})
              </button>
              <button
                type="button"
                className="course-filter-chip"
                aria-pressed={filterMode === 'pending'}
                onClick={() => setFilterMode('pending')}
              >
                Pendentes ({totalLessons - completedCount})
              </button>
            </div>

            <div className="course-modules-list">
              {courseModules.map((mod) => {
                const visibleLessons = mod.lessons.filter(lessonMatchesFilter);
                if (visibleLessons.length === 0) return null;
                const modCompleted = mod.lessons.filter((item) => completedSet.has(item.slug)).length;
                const isOpen = filterMode !== 'all' || openModuleIds.includes(mod.id);

                return (
                  <div key={mod.id} className="course-module-group">
                    <button
                      type="button"
                      className="course-module-toggle"
                      aria-expanded={isOpen}
                      onClick={() => toggleModule(mod.id)}
                    >
                      <span className="course-module-title">
                        <span className="mono">{mod.code}</span>
                        <strong>{mod.title}</strong>
                      </span>
                      <span className="course-module-right">
                        <span className="mono">{modCompleted}/{mod.lessons.length}</span>
                        {isOpen ? <ChevronDown size={17} aria-hidden="true" /> : <ChevronRight size={17} aria-hidden="true" />}
                      </span>
                    </button>

                    {isOpen && (
                      <ul className="course-lesson-list">
                        {visibleLessons.map((item) => {
                          const active = item.slug === lesson.slug;
                          const done = completedSet.has(item.slug);
                          return (
                            <li key={item.slug}>
                              <button
                                type="button"
                                className="course-lesson-item"
                                aria-current={active ? 'true' : undefined}
                                onClick={() => selectLesson(item.slug)}
                              >
                                <span className="course-lesson-icon" aria-hidden="true">
                                  {done ? (
                                    <CheckCircle2 size={16} className="is-done" />
                                  ) : active ? (
                                    <Play size={15} className="is-playing" />
                                  ) : (
                                    <Circle size={15} />
                                  )}
                                </span>
                                <span className="course-lesson-text">
                                  <strong>{String(item.order).padStart(2, '0')}. {item.title}</strong>
                                  <span className="course-lesson-sub">
                                    <span className="mono">{item.duration}</span>
                                    {item.article.status === 'published' && (
                                      <span className="course-blog-pill mono">BLOG</span>
                                    )}
                                  </span>
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      <section className="course-bridge-section" aria-labelledby="como-funciona-titulo">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Curso + Blog integrados</p>
              <h2 id="como-funciona-titulo">Cada problema real vira um artigo e uma aula prática</h2>
            </div>
            <p>Em vez de separar teoria solta de prática, o blog explica o caso real em profundidade e a trilha gratuita mostra o passo a passo com auditoria.</p>
          </div>

          <div className="process-strip">
            <article className="process-step">
              <span className="mono">01</span>
              <div>
                <h3>Problema real no Blog</h3>
                <p>Você publica o caso de negócio no blog com contexto, regras de corte, SQL, Python e armadilhas reais de operação.</p>
              </div>
            </article>
            <article className="process-step">
              <span className="mono">02</span>
              <div>
                <h3>Videoaula curta e objetiva</h3>
                <p>A aula gratuita aqui em `/curso/` demonstra a execução prática sem enrolação — conectada ao artigo com link bidirecional.</p>
              </div>
            </article>
            <article className="process-step">
              <span className="mono">03</span>
              <div>
                <h3>Auditoria e prova real</h3>
                <p>Todo módulo termina com checklist de sanidade e prompt seguro (schema + amostra sintética) para não confiar às cegas na IA.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="course-loop-section" aria-labelledby="metodo-loop-titulo">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">O método central</p>
              <h2 id="metodo-loop-titulo">Loop do Analista com IA (5 etapas)</h2>
            </div>
            <p>Planilhas, SQL, Python e Power BI seguem exatamente a mesma disciplina técnica em todos os módulos.</p>
          </div>

          <ol className="course-loop-grid">
            {analystLoopSteps.map((item) => (
              <li key={item.step} className="course-loop-card">
                <span className="mono">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="lista-de-interesse" className="course-waitlist-section contact-section">
        <div className="shell contact-layout">
          <div>
            <p className="eyebrow">Próximo passo · Formação completa</p>
            <h2>Quer avisos da Turma 1 com projetos auditados?</h2>
            <p>
              Esta trilha gratuita já cobre os fundamentos. Na formação completa entram bases sujas reais de ERP, cenários de “Caça aos Bugs da IA”, modelagem dimensional e projetos de portfólio defendíveis em entrevista.
            </p>
          </div>
          <InquiryForm course />
        </div>
      </section>
    </>
  );
}
