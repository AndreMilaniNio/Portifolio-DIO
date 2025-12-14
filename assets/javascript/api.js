async function fetchProfileData() {
    const response = await fetch("../data/profile.json");
    const data = await response.json();
    return data;
}