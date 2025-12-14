function updateProfile(profileData) {
  const photo = document.getElementById("profile-photo");
  const name = document.getElementById("profile-name");
  const job = document.getElementById("profile-job");
  const location = document.getElementById("profile-location");
  const phone = document.getElementById("profile-phone");
  const email = document.getElementById("profile-email");

  // Trocando informações do perfil
  photo.src = profileData.photo;
  photo.alt = profileData.name;
  name.innerHTML = profileData.name;

  job.innerHTML = profileData.job;
  location.innerHTML = profileData.location;
  phone.textContent = profileData.phone;
  phone.href = `tel:${profileData.phone}`;
  email.innerHTML = profileData.email;
  email.href = `mailto:${profileData.email}`;
}

function updateSoftSkills(profileData) {
  const softSkills = document.getElementById("profile-softSkills");

  softSkills.innerHTML = profileData.skills.softSkills
    .map((skills) => `<li>${skills}</li>`)
    .join("");
}

function updateLanguages(profileData) {
  const languages = document.getElementById("languages");
  languages.innerHTML = profileData.languages
    .map((lang) => `<li><i class="fa-solid fa-check"></i>${lang}</li>`)
    .join("");
}

// Não vi necessidade em preencher meus dados de potifólio, sendo que já posso alterar por aqui de forma consistente

function updatePortifolio(profileData) {
  const professionalExperience = document.getElementById(
    "profile-professionalExperience"
  );

  professionalExperience.innerHTML = profileData.professionalExperience
    .map((experience) => {
      return `
      <li>
        <h2 class="title">${experience.name}</h2>
        <p class="period">
          <i class="fa-solid fa-calendar"></i>${experience.period}
        </p>
        <p>
          ${experience.description}
        </p>
      </li>`;
    })
    .join("");
}

(async () => {
  const profileData = await fetchProfileData();
  updateProfile(profileData);
  updateSoftSkills(profileData);
  updateLanguages(profileData);
  updatePortifolio(profileData);
})();
