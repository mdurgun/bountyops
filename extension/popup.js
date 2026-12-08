'use strict';

const words={
  en:{subtitle:'Research Companion',explain:'Capture a page reference for your research. Query values are removed before anything is copied.',language:'Language',captureType:'Capture type',finding:'Finding lead',asset:'Asset reference',pageReference:'Page reference',note:'Research note',optional:'(optional)',notePlaceholder:'What are you checking here?',localTitle:'Private by default',localCopy:'The active tab is read only when you open the extension. Page details stay in this popup unless you choose to copy or save them.',copyNote:'Copy research note',copyJson:'Copy BountyOps import',proTitle:'BountyOps Pro',proSubtitle:'Local capture library and reusable templates',price:'$10 once',buyPro:'Get Pro',licensePlaceholder:'Gumroad license key',activate:'Activate',saveCapture:'Save to private library',library:'Saved captures',disclosure:'Pro activation sends only the license key and product ID to Gumroad for verification. Captured page details are not sent.',openBountyOps:'Open BountyOps',privacy:'Privacy',reading:'Reading active tab…',webOnly:'Only ordinary HTTP and HTTPS pages can be captured.',noPage:'No readable web page is active. Open a regular web page and reopen the extension.',copied:'Copied. Paste it into a BountyOps note.',jsonCopied:'Import JSON copied. In BountyOps, use Import results or Import scanner output.',copyFailed:'Copy failed. Select the reference and copy it manually.',saved:'Saved in this browser only.',proSaved:'Pro library is not available until a license is activated.',configMissing:'Checkout is not configured yet. The extension works free while Pro billing is set up.',licenseMissing:'Enter the license key from your purchase receipt.',checking:'Checking license with Gumroad…',licenseOk:'Pro is active on this browser.',licenseBad:'License not accepted. Check the key and try again.',licenseOffline:'Gumroad could not be reached. Check your connection and retry.',activationNeedsConfig:'License verification is not configured yet.',libraryEmpty:'No saved captures yet.',libraryCopy:'Copy',libraryRemove:'Remove',keyStored:'License key stored in this browser for periodic validation.',historyFailed:'Browser storage is unavailable.'},
  tr:{subtitle:'Araştırma Eklentisi',explain:'Araştırma için sayfa kaydı hazırla. Kopyalamadan önce URL parametrelerinin değerleri gizlenir.',language:'Dil',captureType:'Kayıt türü',finding:'Bulgu adayı',asset:'Varlık kaydı',pageReference:'Sayfa referansı',note:'Araştırma notu',optional:'(isteğe bağlı)',notePlaceholder:'Bu sayfada neyi inceliyorsun?',localTitle:'Varsayılan olarak gizli',localCopy:'Etkin sekme yalnızca eklentiyi açtığında okunur. Kopyalamayı veya kaydetmeyi seçmediğin sürece sayfa bilgileri bu pencerede kalır.',copyNote:'Araştırma notunu kopyala',copyJson:'BountyOps içe aktarma verisini kopyala',proTitle:'BountyOps Pro',proSubtitle:'Yerel kayıt kitaplığı ve tekrar kullanılabilir şablonlar',price:'Tek seferlik $10',buyPro:'Pro’yu edin',licensePlaceholder:'Gumroad lisans anahtarı',activate:'Etkinleştir',saveCapture:'Özel kitaplığa kaydet',library:'Kaydedilenler',disclosure:'Pro etkinleştirmesi doğrulama için yalnızca lisans anahtarını ve ürün kimliğini Gumroad’a gönderir. Sayfa bilgileri gönderilmez.',openBountyOps:'BountyOps’u aç',privacy:'Gizlilik',reading:'Etkin sekme okunuyor…',webOnly:'Yalnızca normal HTTP ve HTTPS sayfaları kaydedilebilir.',noPage:'Okunabilir etkin bir web sayfası yok. Normal bir web sayfası açıp eklentiyi yeniden aç.',copied:'Kopyalandı. BountyOps notuna yapıştırabilirsin.',jsonCopied:'İçe aktarma verisi kopyalandı. BountyOps’ta Sonuçları içe aktar veya Tarama çıktısını içe aktar seçeneğini kullan.',copyFailed:'Kopyalanamadı. Referansı seçip elle kopyala.',saved:'Yalnızca bu tarayıcıya kaydedildi.',proSaved:'Lisans etkinleştirilene kadar Pro kitaplığı kullanılamaz.',configMissing:'Ödeme kurulumu henüz tamamlanmadı. Pro hazırlanırken eklentinin ücretsiz özellikleri kullanılabilir.',licenseMissing:'Satın alma makbuzundaki lisans anahtarını gir.',checking:'Lisans Gumroad ile doğrulanıyor…',licenseOk:'Pro bu tarayıcıda etkin.',licenseBad:'Lisans kabul edilmedi. Anahtarı kontrol edip tekrar dene.',licenseOffline:'Gumroad’a bağlanılamadı. Bağlantını kontrol edip yeniden dene.',activationNeedsConfig:'Lisans doğrulaması henüz yapılandırılmadı.',libraryEmpty:'Henüz kayıt yok.',libraryCopy:'Kopyala',libraryRemove:'Kaldır',keyStored:'Lisans anahtarı, düzenli doğrulama için bu tarayıcıda saklandı.',historyFailed:'Tarayıcı saklama alanı kullanılamıyor.'}
};

const $=s=>document.querySelector(s);
const el={reference:$('#reference'),note:$('#note'),kind:$('#kind'),copyNote:$('#copyNote'),copyJson:$('#copyJson'),status:$('#status'),language:$('#language'),buy:$('#buyPro'),key:$('#licenseKey'),activate:$('#activate'),save:$('#saveCapture'),library:$('#library'),count:$('#captureCount'),billing:$('#billingStatus')};
let lang=(navigator.language||'en').toLowerCase().startsWith('tr')?'tr':'en';
let pageTitle='';
let safeUrl='';
let currentCapture=null;
let licenseState=null;
let storageAvailable=false;
const t=k=>(words[lang]||words.en)[k]||words.en[k]||k;

function applyLanguage(){
  document.documentElement.lang=lang;
  el.language.value=lang;
  if(!currentCapture)el.reference.value=t('reading');
  document.querySelectorAll('[data-i18n]').forEach(node=>{const key=node.dataset.i18n;node.textContent=t(key)});
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node=>{node.placeholder=t(node.dataset.i18nPlaceholder)});
  $('#downloadJson').textContent=lang==='tr'?'İçe aktarma dosyasını indir':'Download import file';
  $('#template').placeholder=lang==='tr'?'Hipotez: {{title}}\nKanıt: ':'Hypothesis: {{title}}\nEvidence: ';
  $('#template').previousElementSibling.textContent=lang==='tr'?'Tekrar kullanılabilir not şablonun':'Your reusable note template';
  $('#saveTemplate').textContent=lang==='tr'?'Şablonu kaydet':'Save template';
  $('#insertTemplate').textContent=lang==='tr'?'Şablonu nota ekle':'Insert template';
  $('#clearLocal').textContent=lang==='tr'?'Yerel Pro verilerini sil':'Clear local Pro data';
  $('.pro-head small').textContent=lang==='tr'?'Yerel kayıt kitaplığı ve bir not şablonu':'Local capture library and one reusable note template';
  el.kind.querySelector('option[value="finding"]').textContent=t('finding');
  el.kind.querySelector('option[value="asset"]').textContent=t('asset');
  renderLibrary().catch(()=>{el.billing.textContent=t('historyFailed')});
}

function redactUrl(raw){
  const url=new URL(raw);
  if(!['http:','https:'].includes(url.protocol))throw new Error('webOnly');
  url.username='';url.password='';
  const names=[...url.searchParams.keys()];url.search='';
  for(const name of names)url.searchParams.append(name,'[REDACTED]');
  url.hash='';
  return url.toString();
}

function capture(){
  if(!currentCapture)return null;
  const title=pageTitle.replace(/[\r\n]+/g,' ').trim().slice(0,300);
  const note=el.note.value.trim().slice(0,1200);
  return {id:currentCapture.id,title,url:safeUrl,note,kind:el.kind.value,createdAt:currentCapture.createdAt};
}

function markdown(c){
  const heading=c.kind==='finding'?'Finding lead':'Asset reference';
  return `## ${heading}: ${c.title}\n\n- URL: ${c.url}\n- Captured: ${new Date(c.createdAt).toISOString()}\n${c.note?`\n### Research note\n${c.note}\n`:''}\nScanner output is a lead only. Verify scope and impact manually before reporting.`;
}

function bountyOpsImport(c){
  if(c.kind==='asset'){
    const host=new URL(c.url).hostname;
    return JSON.stringify({host,url:c.url,source:'BountyOps Companion',status:'Discovered',note:c.note},null,2);
  }
  return JSON.stringify({findings:[{title:c.title,target:c.url,severity:'info',status:'Needs validation',source:'BountyOps Companion',summary:c.note,verified:false,created:c.createdAt,updated:c.createdAt}]},null,2);
}

function downloadImport(){
  const c=capture();if(!c)return;
  const blob=new Blob([bountyOpsImport(c)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;link.download=`bountyops-${c.kind}-${new URL(c.url).hostname.replace(/[^a-z0-9.-]+/gi,'-')}.json`;
  link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
  el.status.textContent=lang==='tr'?'BountyOps JSON dosyası indirildi. Varlıklar veya Bulgular bölümünden içe aktar.':'BountyOps JSON downloaded. Import it from Assets or Findings.';
}

async function copyText(text,success){
  try{await navigator.clipboard.writeText(text);el.status.textContent=t(success)}
  catch{el.status.textContent=t('copyFailed')}
}

async function readActiveTab(){
  const [tab]=await chrome.tabs.query({active:true,lastFocusedWindow:true});
  if(!tab?.url||!tab?.title)throw new Error('noPage');
  pageTitle=tab.title;
  safeUrl=redactUrl(tab.url);
  currentCapture={id:crypto.randomUUID(),createdAt:new Date().toISOString()};
  el.reference.value=`${pageTitle}\n${safeUrl}`;
  el.copyNote.disabled=false;el.copyJson.disabled=false;$('#downloadJson').disabled=false;updateProControls();
}

function updateProControls(){
  const active=!!licenseState?.active;
  el.save.disabled=!active||!currentCapture;
  $('#saveTemplate').disabled=!active;
  $('#insertTemplate').disabled=!active;
}

async function readLicense(){
  const saved=await chrome.storage.local.get(['bountyopsLicense']);
  licenseState=saved.bountyopsLicense||null;
  if(licenseState?.active&&Date.now()-Number(licenseState.checkedAt||0)>30*24*60*60*1000){
    const verified=await verifyKey(licenseState.key,false);
    if(verified===false){licenseState=null;await chrome.storage.local.remove('bountyopsLicense')}
  }
  updateProControls();
  el.key.value='';
  el.billing.textContent=licenseState?.active?t('licenseOk'):(!globalThis.BOUNTYOPS_BILLING?.productId||!globalThis.BOUNTYOPS_BILLING?.checkoutUrl)?t('configMissing'):'';
}

async function verifyKey(key,showStatus=true){
  const config=globalThis.BOUNTYOPS_BILLING||{};
  if(!config.productId){if(showStatus)el.billing.textContent=t('activationNeedsConfig');return false}
  const form=new URLSearchParams({product_id:config.productId,license_key:key,increment_uses_count:'false'});
  if(showStatus)el.billing.textContent=t('checking');
  try{
    const response=await fetch('https://api.gumroad.com/v2/licenses/verify',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:form.toString()});
    const data=await response.json();
    const purchase=data.purchase||{};
    const valid=response.ok&&data.success===true&&purchase.refunded!==true&&purchase.disputed!==true&&purchase.chargebacked!==true;
    if(valid){
      licenseState={active:true,key,checkedAt:Date.now()};
      await chrome.storage.local.set({bountyopsLicense:licenseState});
      updateProControls();
      if(showStatus)el.billing.textContent=t('licenseOk');
      return true;
    }
    if(showStatus)el.billing.textContent=t('licenseBad');
    return false;
  }catch{
    if(showStatus)el.billing.textContent=t('licenseOffline');
    return null;
  }
}

async function saveCurrent(){
  if(!licenseState?.active){el.status.textContent=t('proSaved');return}
  const c=capture();if(!c)return;
  try{
    const {bountyopsCaptures=[]}=await chrome.storage.local.get(['bountyopsCaptures']);
    const list=[c,...bountyopsCaptures.filter(x=>x.id!==c.id)].slice(0,200);
    await chrome.storage.local.set({bountyopsCaptures:list});
    el.status.textContent=t('saved');
    await renderLibrary();
  }catch{el.status.textContent=t('historyFailed')}
}

async function saveTemplate(){
  if(!licenseState?.active){el.status.textContent=t('proSaved');return}
  const value=$('#template').value.trim().slice(0,1200);
  if(!value){el.status.textContent=lang==='tr'?'Önce şablon metnini yaz.':'Write a template first.';return}
  await chrome.storage.local.set({bountyopsTemplate:value});
  el.status.textContent=lang==='tr'?'Şablon bu tarayıcıya kaydedildi.':'Template saved in this browser.';
}

async function insertTemplate(){
  if(!licenseState?.active){el.status.textContent=t('proSaved');return}
  const {bountyopsTemplate=''}=await chrome.storage.local.get(['bountyopsTemplate']);
  if(!bountyopsTemplate){el.status.textContent=lang==='tr'?'Önce bir şablon kaydet.':'Save a template first.';return}
  const c=capture();
  const text=bountyopsTemplate.replaceAll('{{title}}',c?.title||pageTitle).replaceAll('{{url}}',safeUrl).replaceAll('{{date}}',new Date().toISOString().slice(0,10));
  el.note.value=text;
  el.status.textContent=lang==='tr'?'Şablon nota eklendi.':'Template inserted into the note.';
}

async function clearLocalData(){
  const prompt=lang==='tr'?'Bu tarayıcıdaki kayıtlı Pro notları, şablon ve lisans anahtarı silinsin mi?':'Delete saved Pro captures, template, and license key from this browser?';
  if(!window.confirm(prompt))return;
  await chrome.storage.local.remove(['bountyopsLicense','bountyopsCaptures','bountyopsTemplate']);
  licenseState=null;$('#template').value='';el.key.value='';updateProControls();
  el.billing.textContent=t('configMissing');el.status.textContent=lang==='tr'?'Yerel Pro verileri silindi.':'Local Pro data was deleted.';
  await renderLibrary();
}

async function renderLibrary(){
  if(!storageAvailable)return;
  const {bountyopsCaptures=[]}=await chrome.storage.local.get(['bountyopsCaptures']);
  el.count.textContent=String(bountyopsCaptures.length);
  if(!bountyopsCaptures.length){el.library.textContent=t('libraryEmpty');return}
  el.library.replaceChildren();
  bountyopsCaptures.slice(0,30).forEach(item=>{
    const card=document.createElement('div');card.className='library-item';
    const title=document.createElement('b');title.textContent=item.title||item.url;
    const url=document.createElement('small');url.textContent=item.url||'';
    const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.textContent=t('libraryCopy');
    copy.addEventListener('click',()=>copyText(markdown(item),'copied'));
    const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent=t('libraryRemove');
    remove.addEventListener('click',async()=>{await chrome.storage.local.set({bountyopsCaptures:bountyopsCaptures.filter(x=>x.id!==item.id)});await renderLibrary()});
    card.append(title,url,copy,remove);el.library.append(card);
  });
}

el.language.addEventListener('change',async()=>{lang=el.language.value;await chrome.storage.local.set({bountyopsLanguage:lang});applyLanguage()});
el.kind.addEventListener('change',()=>{el.status.textContent=''});
el.copyNote.addEventListener('click',()=>{const c=capture();if(c)copyText(markdown(c),'copied')});
el.copyJson.addEventListener('click',()=>{const c=capture();if(c)copyText(bountyOpsImport(c),'jsonCopied')});
$('#downloadJson').addEventListener('click',downloadImport);
el.save.addEventListener('click',saveCurrent);
$('#saveTemplate').addEventListener('click',saveTemplate);
$('#insertTemplate').addEventListener('click',insertTemplate);
$('#clearLocal').addEventListener('click',clearLocalData);
el.buy.addEventListener('click',()=>{
  const url=globalThis.BOUNTYOPS_BILLING?.checkoutUrl;
  if(!url){el.billing.textContent=t('configMissing');return}
  chrome.tabs.create({url});
});
el.activate.addEventListener('click',async()=>{
  const key=el.key.value.trim();
  if(!key){el.billing.textContent=t('licenseMissing');return}
  await verifyKey(key,true);
});

(async()=>{
  try{
    const saved=await chrome.storage.local.get(['bountyopsLanguage']);
    storageAvailable=true;
    if(saved.bountyopsLanguage)lang=saved.bountyopsLanguage;
    applyLanguage();
    await readLicense();
    const {bountyopsTemplate=''}=await chrome.storage.local.get(['bountyopsTemplate']);
    $('#template').value=bountyopsTemplate;
    await readActiveTab();
    await renderLibrary();
  }catch(error){
    el.reference.value=t(error.message==='webOnly'?'webOnly':'noPage');
    el.status.textContent=t('noPage');
  }
})();
