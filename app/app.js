/* ==========================================================
   Cypress Playground — SPA em JavaScript puro
   Reconstruída a partir dos seletores usados em cypress/e2e
   ========================================================== */
(() => {
    'use strict'

    const USER = { email: 'papito@cyskills.com.br', password: 'showtime', name: 'Fernando Papito' }

    // Ícones SVG monocromáticos (stroke = currentColor)
    const ICONS = {
        home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
        input: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 10v4M16 10v4"/>',
        textarea: '<path d="M4 5h11M9.5 5v14M17 9v10M14.5 16.5 17 19l2.5-2.5"/>',
        select: '<path d="m6 9 6 6 6-6"/>',
        radio: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4" fill="currentColor"/>',
        checkbox: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
        calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
        upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
        tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
        table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/>',
        move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
        frame: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 13l-2 2 2 2M15 13l2 2-2 2"/>',
        pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
        bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
        logout: '<path d="M9 4H5v16h4"/><path d="M14 8l4 4-4 4M18 12H9"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
        trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
        arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>'
    }
    const icon = (name, size = 18) =>
        `<svg class="svg-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`

    const ROUTES = [
        { path: '/input-fields', title: 'Input Fields', nav: 'Input Fields', icon: 'input', group: 'Formulários', desc: 'Texto, e-mail, número e data' },
        { path: '/textarea', title: 'Textarea', nav: 'Textarea', icon: 'textarea', group: 'Formulários', desc: 'Área de texto com várias linhas' },
        { path: '/checkbox', title: 'Checkbox', nav: 'Checkbox', icon: 'checkbox', group: 'Formulários', desc: 'Múltiplas opções marcáveis' },
        { path: '/radio', title: 'Radio Buttons', nav: 'Radio', icon: 'radio', group: 'Formulários', desc: 'Escolha única entre opções' },
        { path: '/select', title: 'Select', nav: 'Select', icon: 'select', group: 'Formulários', desc: 'Select nativo e múltipla escolha' },
        { path: '/upload', title: 'Upload', nav: 'Upload', icon: 'upload', group: 'Formulários', desc: 'Envio de documento e imagem' },
        { path: '/tags', title: 'Tags', nav: 'Tags', icon: 'tag', group: 'Formulários', desc: 'Campo de tags com Enter' },
        { path: '/date-picker', title: 'Date Picker', nav: 'Date Picker', icon: 'calendar', group: 'Formulários', desc: 'Calendário com mês e ano' },
        { path: '/tables', title: 'Tables', nav: 'Tables', icon: 'table', group: 'Componentes', desc: 'Tabela com exclusão e links' },
        { path: '/cep', title: 'CEP (API dos Correios)', nav: 'CEP', icon: 'pin', group: 'Componentes', desc: 'Endereço via API ViaCEP' },
        { path: '/tasks', title: 'Task Board', nav: 'Drag and Drop', icon: 'move', group: 'Componentes', desc: 'Quadro de tarefas arrastáveis' },
        { path: '/iframe', title: 'IFrame', nav: 'IFrame', icon: 'frame', group: 'Componentes', desc: 'Formulário dentro de um iframe' }
    ]

    const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho',
        'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

    const root = document.getElementById('root')
    let cleanups = []

    // ---------- utilidades ----------
    const $ = (sel, ctx = document) => ctx.querySelector(sel)
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)]
    const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

    const onOutside = (el, fn) => {
        const handler = (e) => { if (!e.composedPath().includes(el)) fn() }
        document.addEventListener('click', handler)
        cleanups.push(() => document.removeEventListener('click', handler))
    }

    // ---------- autenticação ----------
    const isLogged = () => sessionStorage.getItem('logged') === 'true'

    // ---------- roteamento ----------
    const navigate = (path) => {
        history.pushState({}, '', path)
        render()
    }

    document.addEventListener('click', (e) => {
        const a = e.target.closest('a[data-link]')
        if (!a) return
        e.preventDefault()
        navigate(a.getAttribute('href'))
    })

    window.addEventListener('popstate', render)

    // ==========================================================
    // Render principal
    // ==========================================================
    function render() {
        cleanups.forEach(fn => fn())
        cleanups = []
        $$('.modal-backdrop').forEach(m => m.remove())

        const logged = isLogged()
        const route = logged ? ROUTES.find(r => r.path === location.pathname) : null
        renderShell(route, logged)

        const page = $('#page')
        if (!logged) return pageLogin(page)
        if (!route) return pageHome(page)

        page.innerHTML = `${pageHeader(route.title, route.desc, route.nav)}<div id="page-body"></div>`
        PAGES[route.path]($('#page-body'))
    }

    const pageHeader = (title, desc, crumb) => `
        <div class="page-header">
            <div><h2>${esc(title)}</h2>${desc ? `<p>${esc(desc)}</p>` : ''}</div>
            <div class="breadcrumb">Playground / <span>${esc(crumb)}</span></div>
        </div>`

    // ---------- Shell (sidebar + topbar) ----------
    function renderShell(route, logged) {
        document.title = `${logged ? (route ? route.title : 'Início') : 'Login'} | Cypress Playground`
        const groups = [...new Set(ROUTES.map(r => r.group))]
        const collapsed = localStorage.getItem('sidebar') === 'collapsed'

        root.innerHTML = `
        <div class="layout${collapsed ? ' collapsed' : ''}">
            <aside class="sidebar">
                <div class="brand-row">
                    <a href="/" data-link class="brand">
                        <div class="logo">C</div><span class="label">Playground</span>
                    </a>
                    <button type="button" class="collapse-btn" id="collapse" aria-label="Recolher menu">${icon('arrowLeft', 20)}</button>
                </div>
                <nav>
                    <div class="nav-section">Test Your Skills</div>
                    <a href="/" data-link class="${logged && !route ? 'active' : ''}" title="Início">${icon('home')}<span class="label">Início</span></a>
                    ${groups.map(g => `
                        <div class="nav-section">${g}</div>
                        ${ROUTES.filter(r => r.group === g).map(r => `
                            <a href="${r.path}" data-link class="${route && route.path === r.path ? 'active' : ''}" title="${esc(r.nav)}">
                                ${icon(r.icon)}<span class="label">${esc(r.nav)}</span></a>`).join('')}
                    `).join('')}
                </nav>
            </aside>
            <div class="main">
                <header class="topbar">
                    <span class="topbar-user">${logged ? `Olá, <strong>${USER.name}</strong>` : ''}</span>
                    <div class="topbar-actions">
                        <button type="button" class="icon-btn" aria-label="Notificações" title="Notificações">${icon('bell')}<span class="dot"></span></button>
                        ${logged ? `<button type="button" class="icon-btn" id="logout" aria-label="Sair" title="Sair">${icon('logout')}</button>` : ''}
                    </div>
                </header>
                <main class="content" id="page"></main>
            </div>
        </div>`

        $('#collapse').addEventListener('click', () => {
            const layout = $('.layout')
            layout.classList.toggle('collapsed')
            localStorage.setItem('sidebar', layout.classList.contains('collapsed') ? 'collapsed' : 'open')
        })

        if (logged) {
            $('#logout').addEventListener('click', () => {
                sessionStorage.removeItem('logged')
                history.pushState({}, '', '/')
                render()
            })
        }
    }

    // ==========================================================
    // Páginas
    // ==========================================================
    function pageLogin(page) {
        page.innerHTML = `
        ${pageHeader('', '', 'Login')}
        <div class="card login-card">
            <h2>Faça login</h2>
            <p class="sub">Acesse o playground com suas credenciais.</p>
            <form novalidate>
                <div class="field">
                    <label for="email">E-mail</label>
                    <div class="input-icon">
                        <input id="email" type="email" data-cy="email" placeholder="seu@email.com" autocomplete="username">
                        ${icon('mail', 20)}
                    </div>
                </div>
                <div class="field">
                    <label for="password">Senha</label>
                    <div class="input-icon">
                        <input id="password" type="password" data-cy="password" placeholder="••••••••" autocomplete="current-password">
                        ${icon('lock', 20)}
                    </div>
                </div>
                <div id="notice-slot"></div>
                <button type="submit" class="btn btn-block" data-cy="login-button">Entrar</button>
                <p class="hint">Dica: papito@cyskills.com.br / showtime</p>
            </form>
        </div>`

        $('form', page).addEventListener('submit', (e) => {
            e.preventDefault()
            const email = $('[data-cy="email"]').value.trim()
            const password = $('[data-cy="password"]').value
            let msg = ''

            if (!email) msg = 'Parece que você esqueceu de informar seu e-mail.'
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = 'O formato do e-mail está incorreto. Por favor, verifique e tente novamente!'
            else if (!password) msg = 'Por favor, digite sua senha para continuar.'
            else if (email !== USER.email || password !== USER.password) msg = 'E-mail ou senha incorretos. Por favor, tente novamente!'

            if (msg) {
                $('#notice-slot').innerHTML = `<div class="notice"><p>${esc(msg)}</p></div>`
                return
            }

            sessionStorage.setItem('logged', 'true')
            render()
        })
    }

    function pageHome(page) {
        page.innerHTML = `
        <div class="page-header">
            <div class="welcome">
                <h1 data-cy="welcome-title">Boas vindas ao Cypress Playground</h1>
                <p>Escolha um componente no menu ao lado e pratique a automação de cada tipo de campo.</p>
            </div>
            <div class="breadcrumb">Playground / <span>Início</span></div>
        </div>
        <div class="tiles">
            ${ROUTES.map(r => `
                <a class="tile" href="${r.path}" data-link>
                    <span class="tile-ico">${icon(r.icon, 22)}</span>
                    <strong>${esc(r.title)}</strong>
                    <span>${esc(r.desc)}</span>
                </a>`).join('')}
        </div>`
    }

    const PAGES = {
        '/input-fields'(el) {
            el.innerHTML = `
            <form class="card grid-2" onsubmit="return false">
                <div class="field"><label for="name">Nome completo</label>
                    <input id="name" type="text" name="name" placeholder="John Doe"></div>
                <div class="field"><label for="in-email">E-mail</label>
                    <input id="in-email" type="email" name="email" placeholder="john@doe.com"></div>
                <div class="field"><label for="in-number">Número</label>
                    <input id="in-number" type="number" name="number" placeholder="0"></div>
                <div class="field"><label for="in-date">Data</label>
                    <input id="in-date" type="date" name="date"></div>
                <div class="field"><label for="in-disabled">Campo desabilitado</label>
                    <input id="in-disabled" type="text" name="disabled" value="Não editável" disabled></div>
                <div class="field"><label for="in-readonly">Campo somente leitura</label>
                    <input id="in-readonly" type="text" name="readonly" value="Somente leitura" readonly></div>
            </form>`
        },

        '/textarea'(el) {
            el.innerHTML = `
            <div class="card stack">
                <div class="field"><label for="message">Mensagem</label>
                    <textarea id="message" name="message" maxlength="500" placeholder="Escreva sua mensagem aqui..."></textarea></div>
                <span class="hint"><span id="chars">0</span>/500 caracteres</span>
            </div>`
            $('#message').addEventListener('input', e => { $('#chars').textContent = e.target.value.length })
        },

        '/select'(el) {
            const langs = ['JavaScript', 'TypeScript', 'Java', 'Python', 'Go', 'Rust', 'C#', 'Ruby', 'Kotlin']
            const selected = new Set()

            el.innerHTML = `
            <div class="card grid-2">
                <div class="field">
                    <label for="framework">Selecione um Framework de Testes</label>
                    <select id="framework" name="framework">
                        <option value="">Selecione...</option>
                        ${['Cypress', 'Playwright', 'Selenium', 'WebdriverIO', 'Robot Framework'].map(f => `<option value="${f.toLowerCase()}">${f}</option>`).join('')}
                    </select>
                </div>
                <div class="field multi">
                    <span class="label">Linguagens de programação</span>
                    <input type="text" readonly placeholder="Linguagens de programação que você conhece">
                    <div class="options" hidden>
                        ${langs.map(l => `<div class="option-item" data-value="${esc(l)}">${esc(l)}</div>`).join('')}
                    </div>
                    <div class="multi-selected"></div>
                </div>
            </div>`

            const multi = $('.multi', el)
            const options = $('.options', el)
            const chips = $('.multi-selected', el)

            const sync = () => {
                $$('.option-item', options).forEach(o => o.classList.toggle('selected', selected.has(o.dataset.value)))
                chips.innerHTML = [...selected].map(l =>
                    `<span class="language-item">${esc(l)}<button type="button" data-remove="${esc(l)}" aria-label="Remover ${esc(l)}">×</button></span>`).join('')
            }

            $('input', multi).addEventListener('click', () => { options.hidden = !options.hidden })
            options.addEventListener('click', (e) => {
                const item = e.target.closest('.option-item')
                if (!item) return
                const v = item.dataset.value
                selected.has(v) ? selected.delete(v) : selected.add(v)
                sync()
            })
            chips.addEventListener('click', (e) => {
                const v = e.target.dataset.remove
                if (v) { selected.delete(v); sync() }
            })
            onOutside(multi, () => { options.hidden = true })
        },

        '/radio'(el) {
            const items = ['Cypress', 'Playwright', 'Selenium', 'WebdriverIO', 'Robot Framework']
            el.innerHTML = `
            <div class="card stack">
                <span class="hint">Qual framework é usado no curso Cypress Skills?</span>
                <div class="choice-list">
                    ${items.map(i => {
                        const id = i.toLowerCase().replace(/\s+/g, '-')
                        return `<div class="choice"><input type="radio" name="framework" id="${id}" value="${id}"><label for="${id}">${i}</label></div>`
                    }).join('')}
                </div>
            </div>`
        },

        '/checkbox'(el) {
            const items = [['javascript', 'JavaScript'], ['python', 'Python'], ['rust', 'Rust'], ['go', 'Go'], ['typescript', 'TypeScript']]
            el.innerHTML = `
            <div class="card stack">
                <span class="hint">Marque as linguagens de programação que você conhece.</span>
                <div class="choice-list">
                    ${items.map(([id, label]) => `<div class="choice"><input type="checkbox" name="langs" id="${id}" value="${id}"><label for="${id}">${label}</label></div>`).join('')}
                </div>
            </div>`
        },

        '/date-picker'(el) {
            const today = new Date()
            let view = { month: today.getMonth(), year: today.getFullYear() }
            let picked = null

            el.innerHTML = `
            <div class="card">
                <div class="field datepicker">
                    <label for="birth">Data de aniversário</label>
                    <input id="birth" type="text" placeholder="Escolha uma data" readonly>
                    <div class="calendar" hidden>
                        <div class="cal-header">
                            <button type="button" class="cal-nav" data-step="-1" aria-label="Mês anterior">‹</button>
                            <select aria-label="Month">${MONTHS.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select>
                            <input type="text" inputmode="numeric" aria-label="Year">
                            <button type="button" class="cal-nav" data-step="1" aria-label="Próximo mês">›</button>
                        </div>
                        <div class="cal-grid"></div>
                    </div>
                </div>
            </div>`

            const box = $('.datepicker', el)
            const input = $('#birth', el)
            const cal = $('.calendar', el)
            const monthSel = $('select[aria-label="Month"]', el)
            const yearIn = $('input[aria-label="Year"]', el)
            const grid = $('.cal-grid', el)

            const drawDays = () => {
                monthSel.value = String(view.month)
                const first = new Date(view.year, view.month, 1).getDay()
                const total = new Date(view.year, view.month + 1, 0).getDate()
                let html = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => `<span class="wd">${d}</span>`).join('')
                html += '<span></span>'.repeat(first)
                for (let d = 1; d <= total; d++) {
                    const isSel = picked && picked.d === d && picked.m === view.month && picked.y === view.year
                    const isToday = d === today.getDate() && view.month === today.getMonth() && view.year === today.getFullYear()
                    html += `<span class="day${isSel ? ' selected' : ''}${isToday ? ' today' : ''}" data-day="${d}"
                        aria-label="${MONTHS[view.month]} ${d}, ${view.year}">${d}</span>`
                }
                grid.innerHTML = html
            }

            const open = () => {
                yearIn.value = view.year
                drawDays()
                cal.hidden = false
            }

            input.addEventListener('click', () => (cal.hidden ? open() : (cal.hidden = true)))

            monthSel.addEventListener('change', () => { view.month = Number(monthSel.value); drawDays() })

            yearIn.addEventListener('focus', () => yearIn.select())
            yearIn.addEventListener('input', () => {
                let digits = yearIn.value.replace(/\D/g, '')
                if (digits.length > 4) digits = digits.slice(-4)
                if (yearIn.value !== digits) yearIn.value = digits
                if (digits.length === 4) { view.year = Number(digits); drawDays() }
            })

            $$('.cal-nav', el).forEach(b => b.addEventListener('click', () => {
                view.month += Number(b.dataset.step)
                if (view.month < 0) { view.month = 11; view.year-- }
                if (view.month > 11) { view.month = 0; view.year++ }
                yearIn.value = view.year
                drawDays()
            }))

            grid.addEventListener('click', (e) => {
                const day = e.target.dataset.day
                if (!day) return
                picked = { d: Number(day), m: view.month, y: view.year }
                input.value = `${String(day).padStart(2, '0')}/${String(view.month + 1).padStart(2, '0')}/${view.year}`
                cal.hidden = true
            })

            onOutside(box, () => { cal.hidden = true })
        },

        '/upload'(el) {
            el.innerHTML = `
            <div class="grid-2">
                <div class="card stack">
                    <div class="field"><span class="label">Documento (PDF, DOC)</span>
                        <div class="dropzone">
                            <input type="file" name="doc" accept=".pdf,.doc,.docx">
                            <span class="hint" id="doc-name">Nenhum documento selecionado</span>
                        </div>
                    </div>
                </div>
                <div class="card stack">
                    <div class="field"><span class="label">Foto</span>
                        <div class="dropzone">
                            <input type="file" name="photo" accept="image/*">
                            <div id="image-upload"><span>Pré-visualização da imagem</span></div>
                        </div>
                    </div>
                </div>
            </div>`

            $('input[name="doc"]', el).addEventListener('change', (e) => {
                const f = e.target.files[0]
                $('#doc-name').textContent = f ? `📄 ${f.name} (${Math.ceil(f.size / 1024)} KB)` : 'Nenhum documento selecionado'
            })

            $('input[name="photo"]', el).addEventListener('change', (e) => {
                const f = e.target.files[0]
                const box = $('#image-upload')
                box.innerHTML = f ? `<img src="${URL.createObjectURL(f)}" alt="${esc(f.name)}">` : '<span>Pré-visualização da imagem</span>'
            })
        },

        '/tags'(el) {
            const tags = []
            el.innerHTML = `
            <div class="card stack">
                <span class="hint">Digite uma tag e pressione <strong>Enter</strong>.</span>
                <div class="tag-input"><input type="text" class="new-tag" placeholder="Adicionar tag..."></div>
            </div>`

            const box = $('.tag-input', el)
            const input = $('.new-tag', el)

            const draw = () => {
                $$('.tag', box).forEach(t => t.remove())
                tags.forEach((t, i) => {
                    const span = document.createElement('span')
                    span.className = 'tag'
                    span.innerHTML = `${esc(t)}<button type="button" aria-label="Remover ${esc(t)}">×</button>`
                    span.querySelector('button').addEventListener('click', () => { tags.splice(i, 1); draw() })
                    box.insertBefore(span, input)
                })
            }

            input.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter') return
                e.preventDefault()
                const v = input.value.trim()
                if (v && !tags.includes(v)) { tags.push(v); draw() }
                input.value = ''
            })
        },

        '/tables'(el) {
            let rows = [
                { id: '1001', platform: 'Instagram', user: 'instapapito', status: true, url: 'https://instagram.com/instapapito' },
                { id: '1002', platform: 'Facebook', user: 'papitodev', status: true, url: 'https://facebook.com/papitodev' },
                { id: '1003', platform: 'X (Twitter)', user: 'papitodev', status: false, url: 'https://x.com/papitodev' },
                { id: '1004', platform: 'Github', user: 'papitodev', status: true, url: 'https://github.com/papitodev' },
                { id: '1005', platform: 'Youtube', user: 'papitodev', status: true, url: 'https://youtube.com/@papitodev' },
                { id: '1006', platform: 'LinkedIn', user: 'papitodev', status: false, url: 'https://linkedin.com/in/papitodev' }
            ]

            el.innerHTML = `<div class="card table-wrap"><table>
                <thead><tr><th>ID</th><th>Rede social</th><th>Usuário</th><th>Status</th><th>Perfil</th><th></th></tr></thead>
                <tbody></tbody></table></div>`

            const tbody = $('tbody', el)
            const draw = () => {
                tbody.innerHTML = rows.map(r => `
                    <tr>
                        <td>${r.id}</td>
                        <td><strong>${esc(r.platform)}</strong></td>
                        <td>@${esc(r.user)}</td>
                        <td><span class="status ${r.status ? 'on' : 'off'}">${r.status ? 'Ativo' : 'Inativo'}</span></td>
                        <td><a href="${r.url}" target="_blank" rel="noopener">Visitar</a></td>
                        <td><button type="button" class="remove-item" data-id="${r.id}" aria-label="Remover" title="Remover">${icon('trash', 16)}</button></td>
                    </tr>`).join('')
            }
            draw()

            tbody.addEventListener('click', (e) => {
                const btn = e.target.closest('.remove-item')
                if (!btn) return
                const row = rows.find(r => r.id === btn.dataset.id)
                confirmModal(`Excluir ${row.platform}?`, 'Esta ação removerá a rede social da tabela.', () => {
                    rows = rows.filter(r => r.id !== row.id)
                    draw()
                })
            })
        },

        '/tasks'(el) {
            const columns = ['To Do', 'In Progress', 'Done']
            const tasks = [
                { id: 1, title: 'Definir requisitos do projeto', col: 'To Do' },
                { id: 2, title: 'Criar protótipos das telas', col: 'To Do' },
                { id: 3, title: 'Configurar ambiente de testes', col: 'To Do' },
                { id: 4, title: 'Escrever testes E2E com Cypress', col: 'In Progress' },
                { id: 5, title: 'Revisar pull requests', col: 'In Progress' },
                { id: 6, title: 'Publicar versão beta', col: 'Done' }
            ]
            let dragging = null

            const draw = () => {
                el.innerHTML = `<div class="board">
                    ${columns.map(c => {
                        const list = tasks.filter(t => t.col === c)
                        return `<div class="column" data-col="${c}">
                            <h4>${c}<span class="count">${list.length}</span></h4>
                            ${list.map(t => `<div class="task" draggable="true" data-id="${t.id}">${esc(t.title)}</div>`).join('')}
                        </div>`
                    }).join('')}
                </div>`

                $$('.task', el).forEach(t => t.addEventListener('dragstart', (e) => {
                    dragging = t.dataset.id
                    if (e.dataTransfer) e.dataTransfer.setData('text/plain', dragging)
                }))

                $$('.column', el).forEach(col => {
                    col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('over') })
                    col.addEventListener('dragleave', () => col.classList.remove('over'))
                    col.addEventListener('drop', (e) => {
                        e.preventDefault()
                        const id = (e.dataTransfer && e.dataTransfer.getData('text/plain')) || dragging
                        const task = tasks.find(t => String(t.id) === String(id))
                        if (task) task.col = col.dataset.col
                        dragging = null
                        draw()
                    })
                })
            }
            draw()
        },

        '/iframe'(el) {
            el.innerHTML = `<div class="card stack">
                <span class="hint">O formulário abaixo está dentro de um <code>&lt;iframe&gt;</code>.</span>
                <div id="iframe-slot"></div>
            </div>`

            const frame = document.createElement('iframe')
            frame.className = 'iframe-box'
            frame.setAttribute('data-cy', 'iframe-inputs')
            frame.title = 'Formulário em iframe'
            $('#iframe-slot', el).appendChild(frame)

            const css = getComputedStyle(document.documentElement)
            const v = (n) => css.getPropertyValue(n).trim()
            const doc = frame.contentDocument
            doc.open()
            doc.write(`<!DOCTYPE html><html><head><style>
                body{margin:0;padding:20px;font-family:"Segoe UI",system-ui,sans-serif;background:${v('--surface-2')};color:${v('--text')}}
                form{display:grid;grid-template-columns:1fr 1fr;gap:14px}
                label{display:block;font-size:13px;font-weight:600;color:${v('--muted')};margin-bottom:6px}
                input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid ${v('--border')};
                      background:${v('--surface')};color:${v('--text')};font:inherit;outline:none}
                input:focus{border-color:${v('--accent')}}
            </style></head><body><form onsubmit="return false">
                <div><label for="fullname">Nome completo</label><input id="fullname" name="fullname" placeholder="Seu nome"></div>
                <div><label for="iemail">E-mail</label><input id="iemail" name="email" type="email" placeholder="voce@email.com"></div>
                <div><label for="phone">Telefone</label><input id="phone" name="phone" placeholder="(11) 99999-9999"></div>
                <div><label for="city">Cidade</label><input id="city" name="city" placeholder="São Paulo"></div>
            </form></body></html>`)
            doc.close()
        },

        '/cep'(el) {
            el.innerHTML = `
            <form class="card stack" novalidate>
                <div class="grid-2">
                    <div class="field"><label for="cep">CEP</label>
                        <input id="cep" type="text" name="cep" maxlength="9" placeholder="00000-000"></div>
                    <div class="field" style="justify-content:flex-end">
                        <button type="submit" class="btn">Cadastrar</button></div>
                    <div class="field"><label for="logradouro">Logradouro</label>
                        <input id="logradouro" type="text" name="logradouro" readonly></div>
                    <div class="field"><label for="bairro">Bairro</label>
                        <input id="bairro" type="text" name="bairro" readonly></div>
                    <div class="field"><label for="cidade">Cidade</label>
                        <input id="cidade" type="text" name="cidade" readonly></div>
                    <div class="field"><label for="estado">Estado</label>
                        <input id="estado" type="text" name="estado" readonly></div>
                </div>
                <div id="cep-msg"></div>
            </form>`

            const form = $('form', el)
            const msg = $('#cep-msg', el)

            form.addEventListener('submit', async (e) => {
                e.preventDefault()
                msg.innerHTML = ''
                const cep = $('#cep').value.replace(/\D/g, '')
                if (cep.length !== 8) {
                    msg.innerHTML = '<div class="notice"><p>Informe um CEP válido com 8 dígitos.</p></div>'
                    return
                }
                try {
                    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
                    const data = await res.json()
                    if (data.erro) throw new Error('not found')
                    $('#logradouro').value = data.logradouro || ''
                    $('#bairro').value = data.bairro || ''
                    $('#cidade').value = data.localidade || ''
                    $('#estado').value = data.uf || ''
                    msg.innerHTML = '<p class="hint">✅ Endereço encontrado com sucesso.</p>'
                } catch {
                    msg.innerHTML = '<div class="notice"><p>Não foi possível encontrar o CEP informado.</p></div>'
                }
            })
        }
    }

    // ---------- Modal de confirmação ----------
    function confirmModal(title, text, onConfirm) {
        const back = document.createElement('div')
        back.className = 'modal-backdrop'
        back.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
            <h3>${esc(title)}</h3><p>${esc(text)}</p>
            <div class="actions">
                <button type="button" class="btn btn-ghost" data-act="cancel">Cancelar</button>
                <button type="button" class="btn btn-danger" data-act="ok">Excluir</button>
            </div></div>`
        document.body.appendChild(back)
        back.addEventListener('click', (e) => {
            const act = e.target.dataset.act
            if (e.target === back || act === 'cancel') back.remove()
            if (act === 'ok') { back.remove(); onConfirm() }
        })
    }

    render()
})()
