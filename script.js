const repositoryList = document.querySelector("#repository-list");
const repositoryCount = document.querySelector("#repository-count");
const status = document.querySelector("#status");

function createRepositoryCard(repository) {
  const item = document.createElement("li");
  item.className = "repository-card";

  const title = document.createElement("h3");
  const link = document.createElement("a");
  link.href = repository.url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = repository.name;
  title.append(link);

  const meta = document.createElement("span");
  meta.className = "repository-meta";
  meta.textContent = `${repository.language} | ${repository.stars.toLocaleString()} stars`;

  const fullName = document.createElement("span");
  fullName.className = "repository-full-name";
  fullName.textContent = repository.fullName;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description;

  item.append(title, meta, fullName, description);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const repositories = await response.json();
    repositoryList.replaceChildren(...repositories.map(createRepositoryCard));
    repositoryCount.textContent = `${repositories.length} repositories`;
    status.textContent = "";
  } catch (error) {
    status.textContent = "The repository list could not be loaded. Please try again later.";
    repositoryCount.textContent = "Unavailable";
    console.error(error);
  }
}

loadRepositories();