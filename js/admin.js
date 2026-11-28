
(() => {
  const $ = id => document.getElementById(id);

  const editor = $('editorView');
  const login = $('loginView');
  const setup = $('setupNotice');
  const flash = $('flash');
  const signOut = $('signOut');

  const defaults = window.DEFAULT_PORTFOLIO;

  let db = null;
  let current = structuredClone(defaults);
  let busy = false;

  function info(message, type = 'success') {
    flash.textContent = message;
    flash.className = 'notice ' + type;
    flash.classList.remove('hidden');
  }

  function show(view) {
    login.classList.toggle('hidden', view !== 'login');
    editor.classList.toggle('hidden', view !== 'editor');
    signOut.classList.toggle('hidden', view !== 'editor');
  }

  function makeInput(label, value = '', type = 'text', max = 450) {
    const l = document.createElement('label');
    l.textContent = label;

    const inp = document.createElement('input');
    inp.value = value || '';
    inp.type = type;
    inp.maxLength = max;
    inp.dataset.field = label;

    l.append(inp);
    return l;
  }

  function makeArea(label, value = '', max = 1000) {
    const l = document.createElement('label');
    l.textContent = label;

    const inp = document.createElement('textarea');
    inp.value = value || '';
    inp.maxLength = max;
    inp.dataset.field = label;

    l.append(inp);
    return l;
  }

  function inputOf(row, name) {
    return [...row.querySelectorAll('input,textarea')]
      .find(x => x.dataset.field === name)
      ?.value.trim() || '';
  }

  // Skills, Projects and Security Labs editor
  function addItem(kind, item = {}) {
    const list = $(kind + 'Editor');
    const card = document.createElement('div');
    card.className = 'dynamic-card';

    const toolbar = document.createElement('div');
    toolbar.className = 'card-toolbar';

    const title = document.createElement('span');
    title.textContent =
      kind === 'skills' ? 'Skill entry' :
      kind === 'projects' ? 'Project entry' :
      'Security Lab entry';

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-button';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => card.remove());

    toolbar.append(title, remove);
    card.append(toolbar);

    if (kind === 'skills') {
      card.append(
        makeInput('Skill title', item.title || '', 'text', 100),
        makeArea('Skill details', item.detail || '', 500)
      );
    }

    else if (kind === 'projects') {
      card.append(
        makeInput('Project title', item.title || '', 'text', 140),
        makeArea('Project description', item.description || '', 850),
        makeInput('Project URL (HTTPS)', item.url || '', 'url', 300),
        makeInput(
          'Tags (comma separated)',
          (item.tags || []).join(', '),
          'text',
          250
        )
      );
    }

    else if (kind === 'caseStudies') {
      card.append(
        makeInput('Lab title', item.title || '', 'text', 140),
        makeArea('Lab description', item.description || '', 850),
        makeInput('Tools / Tag', item.tag || '', 'text', 200),
        makeInput(
          'Testing scope',
          item.scope || 'Controlled Local Lab',
          'text',
          160
        ),
        makeInput(
          'Report URL (HTTPS, optional)',
          item.url || '',
          'url',
          300
        )
      );
    }

    list.append(card);
  }

  const baseFields = [
    'name', 'role', 'headline', 'intro', 'about',
    'location', 'availability', 'photoUrl',
    'email', 'githubUrl', 'linkedinUrl', 'resumeUrl'
  ];

  function populate(body) {
    current = {
      ...structuredClone(defaults),
      ...body
    };

    baseFields.forEach(k => {
      const input = document.querySelector('[name="' + k + '"]');
      if (input) input.value = current[k] || '';
    });

    $('skillsEditor').replaceChildren();
    (current.skills || []).forEach(x => addItem('skills', x));

    $('projectsEditor').replaceChildren();
    (current.projects || []).forEach(x => addItem('projects', x));

    // Security Labs loaded from Supabase or defaults
    $('caseStudiesEditor').replaceChildren();

    const labs = Array.isArray(current.caseStudies)
      ? current.caseStudies
      : (defaults.caseStudies || []);

    labs.forEach(x => addItem('caseStudies', x));
  }

  function collect() {
    const out = { ...current };

    baseFields.forEach(k => {
      out[k] =
        document.querySelector('[name="' + k + '"]')
          ?.value.trim() || '';
    });

    for (const k of [
      'githubUrl', 'photoUrl', 'linkedinUrl', 'resumeUrl'
    ]) {
      if (out[k] && !window.PortfolioDB.safeUrl(out[k])) {
        throw new Error(k + ' must be a valid HTTPS link.');
      }
    }

    out.skills = [...$('skillsEditor').children]
      .map(row => ({
        title: inputOf(row, 'Skill title'),
        detail: inputOf(row, 'Skill details')
      }))
      .filter(x => x.title);

    out.projects = [...$('projectsEditor').children]
      .map(row => ({
        title: inputOf(row, 'Project title'),
        description: inputOf(row, 'Project description'),
        url: inputOf(row, 'Project URL (HTTPS)'),
        tags: inputOf(row, 'Tags (comma separated)')
          .split(',')
          .map(x => x.trim())
          .filter(Boolean)
      }))
      .filter(x => x.title);

    // Collect editable Security Labs
    out.caseStudies = [...$('caseStudiesEditor').children]
      .map(row => ({
        title: inputOf(row, 'Lab title'),
        description: inputOf(row, 'Lab description'),
        tag: inputOf(row, 'Tools / Tag'),
        scope: inputOf(row, 'Testing scope'),
        url: inputOf(row, 'Report URL (HTTPS, optional)')
      }))
      .filter(x => x.title);

    if (out.skills.length > 24 || out.projects.length > 20) {
      throw new Error('Maximum 24 skills and 20 projects.');
    }

    if (out.caseStudies.length > 12) {
      throw new Error('Maximum 12 Security Labs.');
    }

    for (const x of out.projects) {
      if (x.url && !window.PortfolioDB.safeUrl(x.url)) {
        throw new Error('Invalid HTTPS project URL: ' + x.title);
      }
    }

    for (const x of out.caseStudies) {
      if (x.url && !window.PortfolioDB.safeUrl(x.url)) {
        throw new Error('Invalid HTTPS Security Lab URL: ' + x.title);
      }
    }

    return out;
  }

  async function openEditor(user) {
    try {
      const { data: a, error: authErr } = await db
        .from('portfolio_admins')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (authErr) throw authErr;

      if (!a) {
        show('login');
        info(
          'This account is not authorized. Add its User ID to portfolio_admins in the Supabase SQL Editor.',
          'error'
        );
        return;
      }

      const { data, error } = await db
        .from('portfolio_content')
        .select('body,updated_at')
        .eq('id', 'main')
        .single();

      if (error) throw error;

      populate(data.body || defaults);

      $('lastUpdated').textContent =
        'Last saved: ' + new Date(data.updated_at).toLocaleString();

      flash.classList.add('hidden');
      show('editor');

    } catch (err) {
      show('login');
      info('Cannot load editor: ' + err.message, 'error');
    }
  }

  async function init() {
    if (!window.PortfolioDB.isConfigured()) {
      setup.classList.remove('hidden');
      return;
    }

    try {
      await window.PortfolioDB.loadSdk();
      db = window.PortfolioDB.get();

      const { data: sessionData, error: sessionError } =
        await db.auth.getSession();

      if (sessionError) throw sessionError;

      if (sessionData.session) {
        const { data, error } = await db.auth.getUser();

        if (error) throw error;
        await openEditor(data.user);
      } else {
        show('login');
      }

    } catch (err) {
      show('login');
      info('Login initialization error: ' + err.message, 'error');
    }
  }

  $('loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;

    busy = true;
    const btn = $('loginButton');

    btn.disabled = true;
    btn.textContent = 'Signing in…';

    try {
      const { data, error } = await db.auth.signInWithPassword({
        email: $('loginEmail').value.trim(),
        password: $('loginPassword').value
      });

      if (error) throw error;

      $('loginPassword').value = '';
      await openEditor(data.user);

    } catch (err) {
      info('Sign in failed: ' + err.message, 'error');
    } finally {
      busy = false;
      btn.disabled = false;
      btn.textContent = 'Sign in securely';
    }
  });

  $('contentForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;

    busy = true;
    const btn = $('saveButton');

    btn.disabled = true;
    btn.textContent = 'Publishing…';

    try {
      const body = collect();

      const { data, error } = await db
        .from('portfolio_content')
        .update({ body })
        .eq('id', 'main')
        .select('updated_at')
        .single();

      if (error) throw error;

      current = body;

      $('lastUpdated').textContent =
        'Last saved: ' + new Date(data.updated_at).toLocaleString();

      info('Published successfully. Open/refresh the portfolio to see your changes.');

      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (err) {
      info('Save failed: ' + err.message, 'error');
    } finally {
      busy = false;
      btn.disabled = false;
      btn.textContent = 'Save & publish changes';
    }
  });

  signOut.addEventListener('click', async () => {
    if (db) await db.auth.signOut();
    show('login');
    info('Signed out.');
  });

  $('addSkill').addEventListener('click', () => addItem('skills'));
  $('addProject').addEventListener('click', () => addItem('projects'));

  // New Security Labs button
  $('addCaseStudy').addEventListener('click', () => {
    addItem('caseStudies');
  });

  init();
})();
