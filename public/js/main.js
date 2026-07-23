async function fetchJSON(path){
  const res = await fetch(path);
  if(!res.ok) throw new Error('Fetch error');
  return res.json();
}

async function loadProfile(){
  try{
    const p = await fetchJSON('/api/profile');
    if(p.name) document.getElementById('profile-name').textContent = p.name;
    if(p.title) document.getElementById('profile-title').textContent = p.title;
    if(p.bio) document.getElementById('profile-bio').textContent = p.bio;
  }catch(e){console.warn(e)}
}

async function loadSkills(){
  try{
    const skills = await fetchJSON('/api/skills');
    const ul = document.getElementById('skills-list');
    ul.innerHTML = '';
    skills.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s.name;
      ul.appendChild(li);
    });
  }catch(e){console.warn(e)}
}

async function loadProjects(){
  try{
    const projects = await fetchJSON('/api/projects');
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = '';
    projects.forEach(p => {
      const div = document.createElement('div');
      div.className = 'project';
      div.innerHTML = `<h3>${p.title}</h3><p>${p.description || ''}</p><p><strong>Tech:</strong> ${p.tech ? p.tech.join(', ') : ''}</p>`;
      grid.appendChild(div);
    });
  }catch(e){console.warn(e)}
}

async function init(){
  await Promise.all([loadProfile(), loadSkills(), loadProjects()]);

  const form = document.getElementById('contact-form');
  form.addEventListener('submit', async (ev) =>{
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const status = document.getElementById('contact-status');
    status.textContent = 'Sending...';
    try{
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if(res.ok){ status.textContent = 'Message sent — thanks!'; form.reset(); }
      else { status.textContent = json.errors ? json.errors.map(e=>e.msg).join(', ') : (json.error || 'Error'); }
    }catch(e){ status.textContent = 'Network error'; }
  });
}

window.addEventListener('DOMContentLoaded', init);
