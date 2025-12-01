const createBtn = document.getElementById('create-btn');
const projectsContainer = document.getElementById('projects-container');

let projects = [];

createBtn.addEventListener('click', () => {
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  const goal = parseInt(document.getElementById('goal').value);

  if (!title || !description || !goal) return alert('Fill all fields');

  const project = {
    id: Date.now(),
    title,
    description,
    goal,
    raised: 0
  };

  projects.push(project);
  renderProjects();
});

function renderProjects() {
  projectsContainer.innerHTML = '';

  projects.forEach(project => {
    const div = document.createElement('div');
    div.classList.add('project');

    div.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <p>Goal: $${project.goal} | Raised: $${project.raised}</p>
      <input type="number" placeholder="Donate amount" id="donate-${project.id}">
      <button onclick="donate(${project.id})">Donate</button>
    `;

    projectsContainer.appendChild(div);
  });
}

function donate(id) {
  const input = document.getElementById(`donate-${id}`);
  const amount = parseInt(input.value);
  if (!amount || amount <= 0) return alert('Enter a valid amount');

  const project = projects.find(p => p.id === id);
  project.raised += amount;

  renderProjects();
}
