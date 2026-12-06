(() => {
  const audioInput = document.querySelector('#audioFile');
  const audioPreview = document.querySelector('#audioPreview');
  const audioTitle = document.querySelector('#audioTitle');
  const audioMeta = document.querySelector('#audioMeta');
  const lyricsInput = document.querySelector('#lyricsInput');
  const alignButton = document.querySelector('#alignButton');
  const estimateText = document.querySelector('#estimateText');
  const creditEstimate = document.querySelector('#creditEstimate');
  const resultCard = document.querySelector('#resultCard');
  const resultStatus = document.querySelector('#resultStatus');
  const resultEmpty = document.querySelector('#resultEmpty');
  const resultPreview = document.querySelector('#resultPreview');
  const exportButton = document.querySelector('#exportLyricsButton');
  const studioButton = document.querySelector('#sendToStudioButton');
  let audioUrl = null;
  let durationSeconds = 0;

  const formatDuration = (seconds) => {
    const safe = Math.max(0, Math.round(Number(seconds) || 0));
    return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, '0')}`;
  };

  const updateState = () => {
    const hasAudio = Boolean(audioInput.files?.[0]);
    const hasLyrics = lyricsInput.value.trim().length > 0;
    alignButton.disabled = !(hasAudio && hasLyrics);
    if (!hasAudio) {
      creditEstimate.textContent = '—';
      estimateText.textContent = 'Carica un audio per calcolare i crediti stimati.';
      return;
    }
    const minutes = Math.max(1, Math.ceil(durationSeconds / 60));
    creditEstimate.textContent = String(minutes);
    estimateText.textContent = hasLyrics
      ? `Analisi stimata: ${minutes} credito${minutes === 1 ? '' : 'i'} per il test. La modifica grafica successiva non consumerà crediti.`
      : 'Ora incolla il testo esatto della canzone.';
  };

  audioInput.addEventListener('change', () => {
    const file = audioInput.files?.[0];
    if (!file) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = URL.createObjectURL(file);
    audioPreview.src = audioUrl;
    audioPreview.hidden = false;
    audioTitle.textContent = file.name;
    audioMeta.textContent = 'Lettura durata in corso…';
    audioPreview.addEventListener('loadedmetadata', () => {
      durationSeconds = Number.isFinite(audioPreview.duration) ? audioPreview.duration : 0;
      audioMeta.textContent = `${formatDuration(durationSeconds)} · file pronto per il test`;
      updateState();
    }, { once: true });
    updateState();
  });

  lyricsInput.addEventListener('input', updateState);

  alignButton.addEventListener('click', () => {
    resultCard.hidden = false;
    resultEmpty.hidden = false;
    resultPreview.hidden = true;
    resultStatus.textContent = 'Provider non collegato';
    resultStatus.className = 'result-status warning';
    resultEmpty.textContent = 'Il backend di allineamento non è ancora configurato: nessun file è stato inviato e nessun credito è stato consumato. Questa schermata è pronta per il collegamento API.';
    exportButton.disabled = true;
    studioButton.disabled = true;
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  window.addEventListener('beforeunload', () => { if (audioUrl) URL.revokeObjectURL(audioUrl); });
  updateState();
})();
