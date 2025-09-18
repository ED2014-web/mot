// script.js - fetch definition from dictionaryapi.dev
const form = document.getElementById('searchForm');
const input = document.getElementById('wordInput');
const resultBox = document.getElementById('result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const word = input.value.trim();
  if(!word) return;

  resultBox.innerHTML = '<p>Recherche en cours...</p>';

  try {
    // Try French first
    let response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/fr/${encodeURIComponent(word)}`);
    if(!response.ok){
      // Try English if not found in French
      response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    }
    if(!response.ok){
      throw new Error('Mot non trouvé.');
    }
    const data = await response.json();
    displayDefinition(data);
  } catch(err){
    resultBox.innerHTML = `<p style="color:red">${err.message}</p>`;
  }
});

function displayDefinition(data){
  if(!Array.isArray(data) || data.length === 0){
    resultBox.innerHTML = '<p>Aucune définition trouvée.</p>';
    return;
  }
  const entry = data[0];
  let html = `<h2>${entry.word}</h2>`;
  if(entry.phonetics && entry.phonetics.length > 0 && entry.phonetics[0].text){
    html += `<p><em>${entry.phonetics[0].text}</em></p>`;
  }
  if(entry.meanings){
    entry.meanings.forEach(m => {
      html += `<h3>${m.partOfSpeech}</h3><ul>`;
      m.definitions.forEach(d => {
        html += `<li>${d.definition}`;
        if(d.example) html += `<br><em>Exemple : ${d.example}</em>`;
        html += `</li>`;
      });
      html += `</ul>`;
    });
  }
  resultBox.innerHTML = html;
}
