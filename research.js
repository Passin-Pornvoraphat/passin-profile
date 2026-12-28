const me = 'Passin Pornvoraphat';
const weather = [me,'Kanoksri Sarinnapakorn','Ken-ichi Fukui','Peerapon Vateekul'];
const clinical = [me,'Kasenee Tiankanon','Rapat Pittayanon','Natawut Nupairoj','Peerapon Vateekul','Rungsun Rerknimitr'];
// Year, logo asset, venue, format, location or volume, title, authors, source.
const works = [
[2026,'Elsevier','Expert Systems with Applications','Journal article','Vol. 298 · 129607','AERO-Net: AutoEncoder-driven residual optimization network for latent bias correction of WRF-ROMS',weather,'https://doi.org/10.1016/j.eswa.2025.129607'],
[2026,'Red','JSAI 2026','Conference paper','Takasaki, Japan · Jun 2026','A Latent-Space Deep Learning Model for Precipitation Bias Correction in WRF–ROMS',weather,'https://jglobal.jst.go.jp/en/detail?JGLOBAL_ID=202602260374687168'],
[2026,'Stack','NeurIPS 2026','WiML Workshop · Poster','Sydney, Australia · Dec 2026','Where You Put the Space Matters: Boundary-Conditioned Whitespace Robustness in Thai Dense Retrieval',['Arisa Umparat',me],'https://openreview.net/forum?id=s5lFKLsQzP'],
[2026,'NVIDIA-GTC','NVIDIA GTC 2026','Poster · P81056','San Jose, USA · Mar 2026','Neural-Based High-Resolution Weather Localization in Thailand: Downscaling and Forecasting',[me,'Kanta Malaniyom','Kiattikun Chobtham','Kanoksri Sarinnapakorn','Ken-Ichi Fukui','Peerapon Vateekul'],'https://static.rainfocus.com/nvidia/gtc26/sess/1760773272543001wauV/poster/P81056_1773822834023001D4qO.pdf'],
[2024,'Elsevier','Knowledge-Based Systems','Journal article','Vol. 300 · 112213','Real-time gastric intestinal metaplasia segmentation using a deep neural network designed for multiple imaging modes on high-resolution images',clinical,'https://doi.org/10.1016/j.knosys.2024.112213'],
[2024,'Elsevier','Gastrointestinal Endoscopy','Conference abstract','Vol. 99 · Supplement AB13','The performance of trainee endoscopists in diagnosing and segmenting gastric intestinal metaplasia with and without artificial intelligence guidance: A preliminary result',['Kasenee Tiankanon','Nuttanit Pungpippattrakul','Rapat Pittayanon','Nathawadee Lerttanatum','Anapat Sanpavat','Passin Pornvoraphat','Natsida Rathanaviriyachai','Pochara Somvanapanich','Thanrada Vimonsuntirungsri','Aniwat Saleepol','Chidkamon Pattarawongpaiboon','Kanya Hirunrattanaporn','Kandechpong Sritunyarat','Kanteera Sriyudthsak','Nanicha Siriwong','Thitaporn Roongrawee','Peerapon Vateekul','Rungsun Rerknimitr'],'https://doi.org/10.1016/j.gie.2024.04.659'],
[2023,'Elsevier','Computers in Biology and Medicine','Journal article','Vol. 154 · 106582','Real-time gastric intestinal metaplasia diagnosis tailored for bias and noisy-labeled data with multiple endoscopic imaging',[...clinical.slice(0,3),'Phanukorn Sunthornwetchapong',...clinical.slice(4)],'https://doi.org/10.1016/j.compbiomed.2023.106582'],
[2022,'Chulalongkorn','Chulalongkorn University','Master’s thesis','Computer Engineering','Real-time gastric intestinal metaplasia semantic segmentation with multiple abnormalities using deep learning approach',[me],'https://digital.car.chula.ac.th/chulaetd/5805/']
];
const notes = {
  "106582": "We studied how inconsistent annotations and changes in imaging mode affect real-time segmentation. On 2,179 images from King Chulalongkorn Memorial Hospital, the model achieved 91% sensitivity and 96% specificity, processing more than 173 frames per second.",
  "112213": "A useful endoscopy overlay needs to show where abnormal tissue begins and ends. This paper studies how to outline gastric intestinal metaplasia in high-resolution images as the endoscopist switches imaging modes.",
  "129607": "Rainfall models can miss both light showers and heavy rain. AERO-Net learns to correct WRF-ROMS forecasts, with a separate step for values near zero. Across rainfall intensity groups, it reduced macro-averaged root mean square error by 3.6 mm per day compared with the original forecasts.",
  "202602260374687168": "Can we correct rainfall forecasts in a compressed representation of the weather? This conference paper explores how a model can learn systematic errors in WRF–ROMS precipitation estimates in that smaller space.",
  "s5lFKLsQzP": "In Thai, spaces can mark phrase boundaries, and writers may place them differently. We examine whether moving a space changes which documents a search model retrieves, and whether the position of that space matters.",
  "D4qO.pdf": "Our poster covers two tasks for Thailand. One model turns coarse global forecasts into local estimates on a 3 × 3 km grid. The other predicts the next 24 hours at that resolution in seconds on a single NVIDIA A100 GPU.",
  "04.659": "How does AI guidance affect a trainee’s ability to recognize and outline gastric intestinal metaplasia? This preliminary study compares trainees performing both tasks with and without assistance.",
  "5805/": "My master’s thesis explored how to distinguish gastric intestinal metaplasia from other findings, including ulcers and erosions. I adapted a segmentation network for white-light and narrow-band imaging and tuned a separate decision threshold for each mode."
};
const areas = ['Weather','Weather','Language','Weather','Imaging','Imaging','Imaging','Imaging'];
const ids = ['aero','jsai','wiml','gtc','kbs','gie','cbm','thesis'];
const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const years = ['All', ...new Set(works.map(w => String(w[0])))];
let year = years.includes(params.get('year')) ? params.get('year') : 'All';
el('q').value = params.get('q') || '';
if (areas.includes(params.get('area'))) el('area').value = params.get('area');

function render() {
  const area = el('area').value;
  const query = el('q').value.trim().toLowerCase();
  const state = new URLSearchParams();
  if (area) state.set('area', area);
  if (year !== 'All') state.set('year', year);
  if (query) state.set('q', el('q').value);
  history.replaceState(null, '', location.pathname + (state.size ? '?' + state : ''));
  for (const b of el('years').children) b.setAttribute('aria-pressed', b.textContent === year);
  const result = [];
  works.forEach(([y,logo,venue,type,info,title,authors,url], i) => {
    if (area && area !== areas[i] || year !== 'All' && year !== String(y)) return;
    const summary = Object.entries(notes).find(([key]) => url.endsWith(key))?.[1] || '';
    const haystack = [title,venue,info,type,summary,...authors].join(' ').toLowerCase();
    if (!query.split(/\s+/).every(term => haystack.includes(term))) return;
    const poster = i === 2 ? '<a href="https://neurips.cc/media/PosterPDFs/NeurIPS%202026/163674.png?t=1795014816.9721787">View poster</a>' : '';
    const label = ['Journal article','J-GLOBAL','OpenReview','Poster PDF','Journal article','Abstract','PubMed','Thesis'][i];
    const source = i === 6 ? 'https://pubmed.ncbi.nlm.nih.gov/36738708/' : url;
    result.push(`<article class="row">
      <div class="mark"><img src="assets/${logo}.png" class="${logo}" alt=""><strong>${venue}</strong><small>${info}</small></div>
      <div><div class="meta">${y} · ${type}</div><h3><a href="${url}">${title}</a></h3>
      <p class="authors">${authors.join(', ').replace(me,'<strong>'+me+'</strong>')}</p>
      <p class="summary">${summary}</p>
      <div class="resources"><a href="${source}">${label}</a>${poster}<button data-id="${i}">Download BibTeX</button></div></div></article>`);
  });
  el('count').textContent = result.length + ' of ' + works.length + ' works';
  el('works').innerHTML = result.join('') || '<p class="empty">No matching work. Try another term or clear the filters.</p>';
}

function downloadCitation(i) {
  const [year,,venue,,info,title,authors,url] = works[i];
  const kind = ['article','inproceedings','inproceedings','misc','article','article','article','mastersthesis'][i];
  const fields = { title:'{'+title+'}', author:authors.join(' and '), year, url };
  if (kind === 'article') {
    fields.journal = venue;
    fields.volume = info.match(/Vol\. (\d+)/)[1];
    fields.pages = info.split(' ').pop();
    fields.doi = url.split('doi.org/')[1];
    if (i === 5) fields.note = 'Conference abstract';
  } else if (kind === 'inproceedings') {
    fields.booktitle = i === 2 ? 'Women in Machine Learning Workshop @ NeurIPS 2026' : 'Proceedings of the 40th Annual Conference of the Japanese Society for Artificial Intelligence';
  } else if (i === 3) fields.howpublished = 'NVIDIA GTC 2026, Poster P81056';
  else fields.school = venue;
  const key = authors[0].split(' ').pop().toLowerCase()+year+ids[i];
  const bib = '@'+kind+'{'+key+',\n  '+Object.entries(fields).map(([k,v])=>k+' = {'+v+'}').join(',\n  ')+'\n}\n';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([bib],{type:'application/x-bibtex'}));
  a.download = key + '.bib';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
el('works').onclick = e => { if (e.target.matches('button[data-id]')) downloadCitation(Number(e.target.dataset.id)); };
for (const y of years) {
  const b = document.createElement('button');
  b.textContent = y;
  b.onclick = () => { year = y; render(); };
  el('years').append(b);
}
el('q').oninput = el('area').onchange = render;
el('clear').onclick = () => { year='All'; el('q').value=''; el('area').value=''; render(); };
render();
