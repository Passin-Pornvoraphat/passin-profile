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
const filters=document.querySelector('#years');
const topics = { Weather: ['Red','NVIDIA-GTC'], Language: ['Stack'] };
function topic([,logo,,,,,authors]) {
  if (topics.Weather.includes(logo) || authors === weather) return 'Weather';
  return topics.Language.includes(logo) ? 'Language' : 'Imaging';
}
const selection = document.querySelector('#selection');
const reset = document.querySelector('#reset');
function show(year, area) {
  for (const b of filters.children) b.setAttribute('aria-pressed', b.textContent === year);
  selection.hidden = !area;
  reset.textContent = area ? area + '  ×' : '';
  const matches = works.filter(w => area ? topic(w) === area : year === 'All' || String(w[0]) === year);
  document.querySelector('#works').innerHTML = matches.map(([y,logo,venue,type,info,title,authors,url]) =>
    `<a class="row" href="${url}"><div class="mark"><img src="assets/${logo}.png" class="${logo}" alt=""><strong>${venue}</strong><small>${info}</small></div>
    <div><div class="meta">${y} &nbsp; / &nbsp; ${type}</div><h3>${title}</h3><p class="summary">${Object.entries(notes).find(([key])=>url.endsWith(key))?.[1] || ""}</p><p class="authors">${authors.join(', ').replace(me,'<strong>'+me+'</strong>')}</p></div><span class="arrow" aria-hidden="true">↗</span></a>`).join('');
}
for(const year of ['All',...new Set(works.map(w=>String(w[0])))]){
 const b=document.createElement('button');b.textContent=year;b.onclick=()=>show(year);filters.append(b);
}
show('All');
reset.onclick = () => show('All');
for (const link of document.querySelectorAll('a[href="#research"]')) {
  link.onclick = () => {
    if (link.dataset.area) show(null, link.dataset.area);
    else show(link.id === 'yr' ? '2026' : 'All');
  };
}
