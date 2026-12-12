
const categories = [
  ["🌾", "Mazao"],
  ["🌱", "Pembejeo"],
  ["🚜", "Vifaa"],
  ["🏬", "Maghala"],
  ["🏭", "Processing"],
  ["📦", "Packaging"],
  ["🚚", "Usafirishaji"],
  ["🛒", "Masoko"]
];

const listings = [
  {type:"Mazao",name:"Mpunga — Morogoro",detail:"Mfano wa tangazo · tani 5 zinapatikana",price:"TZS 120,000 / gunia"},
  {type:"Pembejeo",name:"Mbegu za mahindi",detail:"Mfano wa tangazo · pakiti mbalimbali",price:"Omba bei"},
  {type:"Maghala",name:"Huduma ya ghala",detail:"Mfano wa huduma · nafasi ya kuhifadhi",price:"Omba quotation"},
  {type:"Processing",name:"Kukoboa mpunga",detail:"Mfano wa huduma · huduma ya processing",price:"Omba quotation"},
  {type:"Usafirishaji",name:"Usafiri wa mazao",detail:"Mfano wa huduma · malori yanapatikana",price:"Omba quotation"},
  {type:"Masoko",name:"Mnunuzi wa mazao",detail:"Mfano wa fursa · buyer connection",price:"Wasiliana"}
];

const catEl = document.querySelector("#categories");
const listEl = document.querySelector("#listings");
const search = document.querySelector("#searchInput");

const registrationDialog = document.querySelector("#registrationDialog");
const registrationForm = document.querySelector("#registrationForm");

let lang = "sw";
let selected = "All";

function renderCategories() {
  catEl.innerHTML = categories.map(([icon, name]) =>
    `<button class="category" data-category="${name}">
      <b>${icon}</b>${name}
    </button>`
  ).join("");

  catEl.querySelectorAll("button").forEach(button => {
    button.onclick = () => {
      selected = button.dataset.category;
      renderListings();
    };
  });
}

function renderListings() {
  const q = search.value.toLowerCase();

  const rows = listings.filter(item =>
    (selected === "All" || item.type === selected) &&
    (item.name + " " + item.detail + " " + item.type)
      .toLowerCase().includes(q)
  );

  listEl.innerHTML = rows.map(item =>
    `<article class="listing">
      <span class="tag">${item.type}</span>
      <h3>${item.name}</h3>
      <p>${item.detail}</p>
      <div class="price">${item.price}</div>
    </article>`
  ).join("") || "<p>Hakuna matokeo yaliyopatikana.</p>";

  document.querySelector("#resultCount").textContent =
    rows.length + " listings";
}

function showInfo(title, message) {
  document.querySelector("#dialogTitle").textContent = title;
  document.querySelector("#dialogText").textContent = message;
  document.querySelector("#infoDialog").showModal();
}

search.addEventListener("input", renderListings);

document.querySelector("#langBtn").onclick = () => {
  lang = lang === "sw" ? "en" : "sw";

  document.querySelector("#langBtn").textContent =
    lang === "sw" ? "EN" : "SW";

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-sw]").forEach(element => {
    element.textContent = element.dataset[lang];
  });

  search.placeholder =
    lang === "sw"
      ? "Tafuta mazao au huduma..."
      : "Search products or services...";

  renderCategories();
};

// Open registration form
document.querySelector("#joinBtn").onclick = () => {
  registrationDialog.showModal();
};

// Close registration form
document.querySelector("#closeRegistration").onclick = () => {
  registrationDialog.close();
};

// LOAD AGROVEX ACCOUNT PROFILE
function loadAccountProfile() {
  const savedProfile = localStorage.getItem("agrovexProfile");

  if (!savedProfile) return;

  const profile = JSON.parse(savedProfile);
  // CALCULATE PROFILE COMPLETION
const completionFields = [
  profile.fullName,
  profile.phone,
  profile.email,
  profile.country
];

const completedFields = completionFields.filter(
  field => field && field.trim() !== ""
).length;

const completionPercentage = Math.round(
  (completedFields / completionFields.length) * 100
);
  // UPDATE PROFILE COMPLETION DISPLAY
document.querySelector(".completion-progress").style.width =
  completionPercentage + "%";

document.querySelector(".profile-completion small").textContent =
  completionPercentage + "% Complete";

  document.getElementById("profileFullName").textContent =
    profile.fullName || "Not provided";

  document.getElementById("profilePhone").textContent =
    profile.phone || "Not provided";

  document.getElementById("profileEmail").textContent =
    profile.email || "Not provided";

  document.getElementById("profileCountry").textContent =
    profile.country || "Not provided";

  const rolesContainer = document.getElementById("accountRoles");
  rolesContainer.replaceChildren();

  profile.roles.forEach(role => {
    const tag = document.createElement("span");
    tag.className = "role-tag";
    tag.textContent = role;
    rolesContainer.appendChild(tag);
  });
}


// Registration form validation
registrationForm.addEventListener("submit", event => {
  event.preventDefault();

  // Collect user information
  const fullName = document.querySelector("#fullName").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const email = document.querySelector("#email").value.trim();
  const country = document.querySelector("#country").value;

  const password = document.querySelector("#password").value;
  const confirmPassword =
    document.querySelector("#confirmPassword").value;

  // Check selected user roles
  const selectedRoles = Array.from(
    registrationForm.querySelectorAll(
      'input[name="roles"]:checked'
    )
  ).map(input => input.value);

  if (selectedRoles.length === 0) {
    alert("Tafadhali chagua angalau jukumu moja.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Nenosiri halifanani. Tafadhali jaribu tena.");
    return;
  }

  // Save AGROVEX user profile
  const userProfile = {
    fullName: fullName,
    phone: phone,
    email: email,
    country: country,
    roles: selectedRoles
  };

  localStorage.setItem(
    "agrovexProfile",
    JSON.stringify(userProfile)
  );

  // Update account profile
  loadAccountProfile();

  alert(
    "Hongera! Fomu imekamilisha ukaguzi wa awali.\n\n" +
    "Majukumu yako yaliyochaguliwa:\n" +
    selectedRoles.join(", ") +
    "\n\nUsajili halisi utawezeshwa baada ya kuunganisha database na mfumo salama wa akaunti."
  );

  registrationDialog.close();
  registrationForm.reset();
});

// Close information dialog
document.querySelector("#closeDialog").onclick = () => {
  document.querySelector("#infoDialog").close();
};

// AGROVEX EDIT PROFILE
const editProfileBtn = document.getElementById("editProfileBtn");
const editProfileSection = document.getElementById("editProfileSection");

editProfileBtn.onclick = () => {
  
// SAVE EDITED AGROVEX PROFILE
const editProfileForm = document.getElementById("editProfileForm");

editProfileForm.addEventListener("submit", event => {
  event.preventDefault();

  const profile = JSON.parse(
    localStorage.getItem("agrovexProfile")
  );
  
// CANCEL EDIT PROFILE
document.getElementById("cancelEditProfile").onclick = () => {
  editProfileSection.hidden = true;
};
  if (!profile) {
    alert("Hakuna taarifa za akaunti zilizopatikana.");
    return;
  }

  profile.fullName =
    document.getElementById("editFullName").value.trim();

  profile.phone =
    document.getElementById("editPhone").value.trim();

  profile.email =
    document.getElementById("editEmail").value.trim();

  profile.country =
    document.getElementById("editCountry").value;

  localStorage.setItem(
    "agrovexProfile",
    JSON.stringify(profile)
  );

  loadAccountProfile();

  editProfileSection.hidden = true;

  alert("Taarifa zako zimebadilishwa kikamilifu!");
});

  const profile = JSON.parse(
    localStorage.getItem("agrovexProfile")
  );

  if (!profile) {
    alert("Hakuna taarifa za akaunti zilizopatikana.");
    return;
  }

  document.getElementById("editFullName").value =
    profile.fullName || "";

  document.getElementById("editPhone").value =
    profile.phone || "";

  document.getElementById("editEmail").value =
    profile.email || "";

  document.getElementById("editCountry").value =
    profile.country || "Tanzania";

  editProfileSection.hidden = false;
  editProfileSection.scrollIntoView({
    behavior: "smooth"
  });
};
// OPEN MANAGE ROLES
const manageRolesBtn =
  document.getElementById("manageRolesBtn");

const manageRolesSection =
  document.getElementById("manageRolesSection");

const manageRolesList =
  document.getElementById("manageRolesList");

manageRolesBtn.onclick = () => {
  const profile = JSON.parse(
    localStorage.getItem("agrovexProfile")
  );
  // SAVE MANAGED ROLES
document.getElementById("saveRolesBtn").onclick = () => {
  const profile = JSON.parse(
    localStorage.getItem("agrovexProfile")
  );

  if (!profile) {
    alert("Hakuna taarifa za akaunti zilizopatikana.");
    return;
  }

  const selectedRoles = Array.from(
    manageRolesList.querySelectorAll(
      'input[name="manageRoles"]:checked'
    )
  ).map(input => input.value);

  if (selectedRoles.length === 0) {
    alert("Tafadhali chagua angalau jukumu moja.");
    return;
  }

  profile.roles = selectedRoles;

  localStorage.setItem(
    "agrovexProfile",
    JSON.stringify(profile)
  );

  loadAccountProfile();

  manageRolesSection.hidden = true;

  alert("Majukumu yako yamehifadhiwa kikamilifu!");
};

  if (!profile) {
    alert("Hakuna taarifa za akaunti zilizopatikana.");
    return;
  }

  const availableRoles = [
    "Farmer",
    "Buyer",
    "Seller",
    "Input Supplier",
    "Transporter",
    "Processor",
    "Warehouse Operator",
    "Service Provider"
  ];

  manageRolesList.replaceChildren();

  availableRoles.forEach(role => {
    const label = document.createElement("label");
    label.className = "role-option";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "manageRoles";
    checkbox.value = role;
    checkbox.checked = profile.roles.includes(role);

    label.appendChild(checkbox);
    label.appendChild(
      document.createTextNode(" " + role)
    );

    manageRolesList.appendChild(label);
  });

  manageRolesSection.hidden = false;

  manageRolesSection.scrollIntoView({
    behavior: "smooth"
  });
};
// CANCEL MANAGE ROLES
document.getElementById("cancelRolesBtn").onclick = () => {
  manageRolesSection.hidden = true;
};
// OPEN ADD ROLE
const addRoleBtn = document.getElementById("addRoleBtn");
const addRoleSection = document.getElementById("addRoleSection");
const addRoleList = document.getElementById("addRoleList");

addRoleBtn.onclick = () => {
  const profile = JSON.parse(
    localStorage.getItem("agrovexProfile")
  );
  // CONFIRM ADD ROLE
document.getElementById("confirmAddRoleBtn").onclick = () => {
  const profile = JSON.parse(
    localStorage.getItem("agrovexProfile")
  );
  // CANCEL ADD ROLE
document.getElementById("cancelAddRoleBtn").onclick = () => {
  addRoleSection.hidden = true;
};
// OPEN AGROVEX BUSINESS PROFILE
const manageBusinessBtn =
  document.getElementById("manageBusinessBtn");

const businessProfileSection =
  document.getElementById("businessProfileSection");

manageBusinessBtn.onclick = () => {
  businessProfileSection.hidden = false;

  businessProfileSection.scrollIntoView({
    behavior: "smooth"
  });
};
  // SAVE AGROVEX BUSINESS PROFILE
const businessProfileForm =
  document.getElementById("businessProfileForm");

businessProfileForm.addEventListener("submit", event => {
  event.preventDefault();

  const businessProfile = {
    businessName:
      document.getElementById("businessName").value.trim(),

    businessType:
      document.getElementById("businessType").value,

    businessLocation:
      document.getElementById("businessLocation").value.trim(),

    businessDescription:
      document.getElementById("businessDescription").value.trim()
  };

  localStorage.setItem(
    "agrovexBusinessProfile",
    JSON.stringify(businessProfile)
  );

  alert("Business Profile imehifadhiwa kikamilifu!");

  businessProfileSection.hidden = true;
});
  // CANCEL AGROVEX BUSINESS PROFILE
document.getElementById("cancelBusinessProfile").onclick = () => {
  businessProfileSection.hidden = true;
};
  if (!profile) {
    alert("Hakuna taarifa za akaunti zilizopatikana.");
    return;
  }

  const selectedNewRoles = Array.from(
    addRoleList.querySelectorAll(
      'input[name="newRoles"]:checked'
    )
  ).map(input => input.value);

  if (selectedNewRoles.length === 0) {
    alert("Tafadhali chagua angalau jukumu moja.");
    return;
  }

  profile.roles = [
    ...new Set([...profile.roles, ...selectedNewRoles])
  ];

  localStorage.setItem(
    "agrovexProfile",
    JSON.stringify(profile)
  );

  loadAccountProfile();

  addRoleSection.hidden = true;

  alert("Hongera! Majukumu mapya yameongezwa kikamilifu.");
};

  if (!profile) {
    alert("Hakuna taarifa za akaunti zilizopatikana.");
    return;
  }

  const availableRoles = [
    "Farmer",
    "Buyer",
    "Seller",
    "Input Supplier",
    "Transporter",
    "Processor",
    "Warehouse Operator",
    "Service Provider"
  ];

  addRoleList.replaceChildren();

  availableRoles
    .filter(role => !profile.roles.includes(role))
    .forEach(role => {
      const label = document.createElement("label");
      label.className = "role-option";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "newRoles";
      checkbox.value = role;

      label.appendChild(checkbox);
      label.appendChild(
        document.createTextNode(" " + role)
      );

      addRoleList.appendChild(label);
    });

  if (addRoleList.children.length === 0) {
    alert("Tayari una majukumu yote 8.");
    return;
  }

  addRoleSection.hidden = false;

  addRoleSection.scrollIntoView({
    behavior: "smooth"
  });
};
// AGROVEX PAGE NAVIGATION

const accountPage = document.getElementById("accountPage");
const mainPage = document.querySelector("main");

function showPage(page) {
  if (page === "account") {
    mainPage.hidden = true;
    accountPage.hidden = false;
  } else {
    mainPage.hidden = false;
    accountPage.hidden = true;
  }

  document.querySelectorAll(".bottom-nav .nav-item")
    .forEach(button => button.classList.remove("active"));

  if (page === "account") {
    document.getElementById("accountNav").classList.add("active");
  } else {
    document.querySelector(".bottom-nav .nav-item").classList.add("active");
  }
}

// Home navigation
document.querySelector(".bottom-nav .nav-item").onclick = () => {
  showPage("home");
};

// Account navigation
document.getElementById("accountNav").onclick = () => {
  showPage("account");
};

// Other navigation placeholders
["marketNav", "networkNav"].forEach(id => {
  document.getElementById(id).onclick = () => {
    showInfo(
      "AGROVEX",
      "Sehemu hii itawezeshwa kwenye hatua zinazofuata za development."
    );
  };
});

renderCategories();
renderListings();
loadAccountProfile();

