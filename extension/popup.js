'use strict';
const words={
en:{subtitle:'Research Companion',explain:'Check saved scope and capture page evidence. Nothing is sent automatically.',language:'Language',currentPage:'Current site',autoDetected:'Detecting active tab…',detected:'Detected',detectFailed:'Could not read this tab.',pageHelp:'The site address appears above. The page title and sanitized URL appear below.',scopeProfile:'Scope profile',newProfile:'New',manageScope:'Manage scope rules',profileName:'Profile name',includeRules:'Allowed hosts — one per line',excludeRules:'Excluded hosts — one per line',scopeHelp:'Use a hostname or *.example.com. Exclusions take priority. Host checks only; paths and IP ranges are not modeled.',saveProfile:'Save profile',deleteProfile:'Delete',captureType:'Capture type',finding:'Finding lead',asset:'Asset reference',pageReference:'Page reference',note:'Research note',optional:'(optional)',notePlaceholder:'What are you checking here?',captureSelection:'Add selected page text',selectionHint:'Only captured when you press the button',selectedText:'Selected page text',localTitle:'Private by default',localCopy:'Current page data stays in this popup unless you choose to copy or save it.',evidence:'Evidence capture',captureScreenshot:'Capture visible screenshot',downloadScreenshot:'Download PNG',screenshotHelp:'Screenshot is taken only after your click. Check it for secrets and personal data before sharing.',copyNote:'Copy report-ready note',copyJson:'Copy BountyOps import',downloadJson:'Download evidence JSON',proTitle:'BountyOps Pro',proSubtitle:'More scope profiles, private library, saved templates and passive subdomain discovery',price:'Planned: $10 once',buyPro:'Get Pro',licensePlaceholder:'Gumroad license key',activate:'Activate',saveCapture:'Save capture to private library',templates:'Saved note templates',newTemplate:'New',templateName:'Template name',templatePlaceholder:'Summary: {{title}}\nURL: {{url}}\nEvidence: {{selection}}',saveTemplate:'Save template',insertTemplate:'Insert in note',library:'Saved captures',clearLocal:'Clear Pro data',disclosure:'Scope is a host-level reminder, not authorization. Page evidence stays local unless you export it.',openBountyOps:'Open BountyOps',privacy:'Privacy',noPage:'No readable web page is active. Open a normal web page and reopen the extension.',webOnly:'Only regular HTTP and HTTPS pages can be captured.',copied:'Copied. Paste it into your report or BountyOps.',jsonCopied:'BountyOps import JSON copied.',copyFailed:'Copy failed. Try again or select the text manually.',saved:'Saved in this browser only.',configMissing:'Pro checkout is not configured yet. Free features remain available.',licenseMissing:'Enter the license key from your purchase receipt.',checking:'Checking license with Gumroad…',licenseOk:'Pro is active on this browser.',licenseBad:'License not accepted. Check the key and try again.',licenseOffline:'Gumroad could not be reached. Check your connection and retry.',activationNeedsConfig:'License verification is not configured yet.',proRequired:'That feature needs Pro. Pro checkout is not active yet.',profileLimit:'Free includes one scope profile. Pro checkout is not active yet.',noProfile:'No scope profile selected',noRules:'Add at least one allowed host to check scope.',inScope:'IN SCOPE — hostname matches an allowed rule. Still verify the live program rules.',excluded:'EXCLUDED — an exclusion rule matches. Do not test this target.',unlisted:'NOT LISTED — no allowed rule matches. Verify the program scope before testing.',profileSaved:'Scope profile saved locally.',profileDeleted:'Scope profile deleted.',profileRequired:'Give this profile a name and add at least one allowed host.',invalidRules:'One or more host rules are invalid. Use a hostname or *.example.com.',selectionEmpty:'No selected text found on this page.',selectionCaptured:'Selected text added below. Review it for sensitive data.',screenshotCaptured:'Visible screenshot captured locally. Review before sharing.',screenshotFailed:'Could not capture the visible page. Reopen on a normal tab and retry.',screenshotDownloaded:'Screenshot downloaded.',jsonDownloaded:'Evidence JSON downloaded.',libraryEmpty:'No saved captures yet.',libraryCopy:'Copy note',libraryRemove:'Remove',templateEmpty:'Choose or write a template first.',templateSaved:'Template saved locally.',templateInserted:'Template inserted into the research note.',writeTemplate:'Write a template name and body first.',clearConfirm:'Delete saved Pro captures, templates, and license key from this browser?',cleared:'Pro data removed from this browser.',storageError:'Browser storage is unavailable.',capturedAt:'Captured'},
tr:{subtitle:'Araştırma Eklentisi',explain:'Kayıtlı kapsamı kontrol et, sayfa kanıtı hazırla. Hiçbir şey otomatik gönderilmez.',language:'Dil',currentPage:'Açık site',autoDetected:'Etkin sekme algılanıyor…',detected:'Algılandı',detectFailed:'Bu sekme okunamadı.',pageHelp:'Ana site adresi yukarıda, sayfa başlığı ve gizlenmiş sayfa URL’i aşağıda görünür.',scopeProfile:'Kapsam profili',newProfile:'Yeni',manageScope:'Kapsam kurallarını yönet',profileName:'Profil adı',includeRules:'İzin verilen alan adları — her satıra bir tane',excludeRules:'Hariç tutulan alan adları — her satıra bir tane',scopeHelp:'Alan adı veya *.example.com kullan. Hariç tutmalar önceliklidir. Yalnızca alan adı kontrol edilir; yollar ve IP aralıkları modellenmez.',saveProfile:'Profili kaydet',deleteProfile:'Sil',captureType:'Kayıt türü',finding:'Bulgu adayı',asset:'Varlık kaydı',pageReference:'Sayfa referansı',note:'Araştırma notu',optional:'(isteğe bağlı)',notePlaceholder:'Bu sayfada neyi inceliyorsun?',captureSelection:'Seçili sayfa metnini ekle',selectionHint:'Yalnızca bu düğmeye basınca alınır',selectedText:'Seçilen sayfa metni',localTitle:'Varsayılan olarak gizli',localCopy:'Kopyalamayı veya kaydetmeyi seçmediğin sürece sayfa bilgileri bu pencerede kalır.',evidence:'Kanıt kaydı',captureScreenshot:'Görünen ekranı yakala',downloadScreenshot:'PNG indir',screenshotHelp:'Ekran görüntüsü yalnızca tıklayınca alınır. Paylaşmadan önce sır ve kişisel verileri kontrol et.',copyNote:'Rapor notunu kopyala',copyJson:'BountyOps içe aktarma verisi',downloadJson:'Kanıt JSON dosyasını indir',proTitle:'BountyOps Pro',proSubtitle:'Daha fazla kapsam profili, özel kitaplık, kayıtlı şablonlar ve pasif alt alan adı keşfi',price:'Planlanan: tek seferlik $10',buyPro:'Pro’yu edin',licensePlaceholder:'Gumroad lisans anahtarı',activate:'Etkinleştir',saveCapture:'Kaydı özel kitaplığa kaydet',templates:'Kaydedilen not şablonları',newTemplate:'Yeni',templateName:'Şablon adı',templatePlaceholder:'Özet: {{title}}\nURL: {{url}}\nKanıt: {{selection}}',saveTemplate:'Şablonu kaydet',insertTemplate:'Nota ekle',library:'Kaydedilenler',clearLocal:'Pro verilerini temizle',disclosure:'Kapsam durumu yalnızca alan adı hatırlatıcısıdır, izin anlamına gelmez. Dışa aktarmadıkça kanıt yerelde kalır.',openBountyOps:'BountyOps’u aç',privacy:'Gizlilik',noPage:'Okunabilir etkin sayfa yok. Normal bir web sayfası açıp eklentiyi yeniden aç.',webOnly:'Yalnızca normal HTTP ve HTTPS sayfaları kaydedilebilir.',copied:'Kopyalandı. Raporuna veya BountyOps’a yapıştırabilirsin.',jsonCopied:'BountyOps içe aktarma JSON’u kopyalandı.',copyFailed:'Kopyalanamadı. Tekrar dene veya metni elle seç.',saved:'Yalnızca bu tarayıcıya kaydedildi.',configMissing:'Pro ödemesi henüz yapılandırılmadı. Ücretsiz özellikler kullanılabilir.',licenseMissing:'Satın alma makbuzundaki lisans anahtarını gir.',checking:'Lisans Gumroad ile doğrulanıyor…',licenseOk:'Pro bu tarayıcıda etkin.',licenseBad:'Lisans kabul edilmedi. Anahtarı kontrol edip tekrar dene.',licenseOffline:'Gumroad’a bağlanılamadı. Bağlantını kontrol edip yeniden dene.',activationNeedsConfig:'Lisans doğrulaması henüz yapılandırılmadı.',proRequired:'Bu özellik Pro gerektiriyor. Pro ödemesi henüz etkin değil.',profileLimit:'Ücretsiz sürüm bir kapsam profili içerir. Pro ödemesi henüz etkin değil.',noProfile:'Kapsam profili seçilmedi',noRules:'Kapsam kontrolü için en az bir izinli alan adı ekle.',inScope:'KAPSAMDA — alan adı izinli kuralla eşleşiyor. Yine de güncel program kurallarını doğrula.',excluded:'HARİÇ — alan adı hariç tutma kuralıyla eşleşiyor. Bu hedefi test etme.',unlisted:'LİSTEDE YOK — izinli kuralla eşleşmiyor. Testten önce program kapsamını doğrula.',profileSaved:'Kapsam profili yerel olarak kaydedildi.',profileDeleted:'Kapsam profili silindi.',profileRequired:'Profil adı ver ve en az bir izinli alan adı ekle.',invalidRules:'Bir veya daha fazla alan adı kuralı geçersiz. Alan adı veya *.example.com kullan.',selectionEmpty:'Bu sayfada seçili metin bulunamadı.',selectionCaptured:'Seçili metin eklendi. Hassas veri içerip içermediğini kontrol et.',screenshotCaptured:'Görünen ekran yerelde yakalandı. Paylaşmadan önce kontrol et.',screenshotFailed:'Ekran yakalanamadı. Normal bir sekmede eklentiyi yeniden açıp tekrar dene.',screenshotDownloaded:'Ekran görüntüsü indirildi.',jsonDownloaded:'Kanıt JSON dosyası indirildi.',libraryEmpty:'Henüz kayıt yok.',libraryCopy:'Notu kopyala',libraryRemove:'Kaldır',templateEmpty:'Önce şablon seç veya yaz.',templateSaved:'Şablon yerel olarak kaydedildi.',templateInserted:'Şablon araştırma notuna eklendi.',writeTemplate:'Önce şablon adı ve içeriğini yaz.',clearConfirm:'Bu tarayıcıdaki Pro kayıtları, şablonlar ve lisans anahtarı silinsin mi?',cleared:'Pro verileri bu tarayıcıdan silindi.',storageError:'Tarayıcı saklama alanı kullanılamıyor.',capturedAt:'Kayıt zamanı'}
};
const $=id=>document.getElementById(id);
const el={language:$('language'),pageDetected:$('pageDetected'),scopeProfile:$('scopeProfile'),scopeBadge:$('scopeBadge'),scopeEditor:$('scopeEditor'),profileName:$('profileName'),includeRules:$('includeRules'),excludeRules:$('excludeRules'),newProfile:$('newProfile'),saveProfile:$('saveProfile'),deleteProfile:$('deleteProfile'),kind:$('kind'),reference:$('reference'),note:$('note'),captureSelection:$('captureSelection'),selectedText:$('selectedText'),captureScreenshot:$('captureScreenshot'),downloadScreenshot:$('downloadScreenshot'),screenshotPreview:$('screenshotPreview'),capturedAt:$('capturedAt'),copyNote:$('copyNote'),copyJson:$('copyJson'),downloadJson:$('downloadJson'),status:$('status'),buy:$('buyPro'),key:$('licenseKey'),activate:$('activate'),saveCapture:$('saveCapture'),templateSelect:$('templateSelect'),newTemplate:$('newTemplate'),templateName:$('templateName'),template:$('template'),saveTemplate:$('saveTemplate'),insertTemplate:$('insertTemplate'),library:$('library'),count:$('captureCount'),billing:$('billingStatus')};
let lang=(navigator.language||'en').toLowerCase().startsWith('tr')?'tr':'en';
let activeTab=null,pageTitle='',safeUrl='',currentScope='unknown',currentCaptureId='',selectedText='',screenshotData='',pageDetectFailed=false;
let licenseState=null,scopeProfiles=[],activeProfileId='',templates=[],storageAvailable=false;
const t=k=>(words[lang]||words.en)[k]||words.en[k]||k;

function applyLanguage(){
 document.documentElement.lang=lang;el.language.value=lang;
 document.querySelectorAll('[data-i18n]').forEach(node=>{node.textContent=t(node.dataset.i18n)});
 document.querySelectorAll('[data-i18n-placeholder]').forEach(node=>{node.placeholder=t(node.dataset.i18nPlaceholder)});
 el.kind.querySelector('option[value="finding"]').textContent=t('finding');
 el.kind.querySelector('option[value="asset"]').textContent=t('asset');
 renderProfiles();renderTemplates();updateScopeBadge();el.pageDetected.textContent=safeUrl?t('detected')+' · '+new URL(safeUrl).origin:pageDetectFailed?t('detectFailed'):t('autoDetected');
 renderLibrary().catch(()=>{el.billing.textContent=t('storageError')});
}
function redactUrl(raw){
 const url=new URL(raw);
 if(!['http:','https:'].includes(url.protocol))throw new Error('webOnly');
 url.username='';url.password='';
 const names=[...url.searchParams.keys()];url.search='';
 names.forEach(name=>url.searchParams.append(name,'[REDACTED]'));
 url.hash='';return url.toString();
}
function normalizeHost(value){
 let raw=String(value||'').trim().toLowerCase();if(!raw)return '';
 if(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)){try{raw=new URL(raw).hostname.toLowerCase()}catch{return ''}}
 raw=raw.replace(/\.$/,'');
 if(!raw||raw.includes('/')||raw.includes(':')||raw.includes('*'))return '';
 if(raw.length>253||! /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(?:\.(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?))*$/i.test(raw))return '';
 return raw;
}
function normalizeRule(value){
 const text=String(value||'').trim().toLowerCase();if(!text)return '';
 const wildcard=text.startsWith('*.');if(text.includes('*')&&!wildcard)return null;
 const host=normalizeHost(wildcard?text.slice(2):text);return host?(wildcard?'*.':'')+host:null;
}
function parseRules(text){
 const raw=String(text||'').split(/[\n,]+/).map(x=>x.trim()).filter(Boolean),out=[];
 for(const item of raw){const rule=normalizeRule(item);if(!rule)return null;out.push(rule)}
 return [...new Set(out)];
}
function hostMatches(host,rule){
 if(rule.startsWith('*.')){const suffix=rule.slice(2);return host!==suffix&&host.endsWith('.'+suffix)}
 return host===rule;
}
function scopeForHost(host){
 const profile=scopeProfiles.find(x=>x.id===activeProfileId);if(!profile||!host)return 'unknown';
 if((profile.exclude||[]).some(rule=>hostMatches(host,rule)))return 'out';
 if((profile.include||[]).some(rule=>hostMatches(host,rule)))return 'in';
 return 'unknown';
}
function scopeLabel(value){return value==='in'?t('inScope'):value==='out'?t('excluded'):t('unlisted')}
function updateScopeBadge(){
 const host=safeUrl?new URL(safeUrl).hostname:'';
 currentScope=scopeForHost(host);el.scopeBadge.className='scope-badge '+currentScope;
 const prefix=host?host+' · ':'';
 el.scopeBadge.textContent=prefix+(currentScope==='in'?t('inScope'):currentScope==='out'?t('excluded'):scopeProfiles.length?t('unlisted'):t('noProfile'));
}
function loadProfileEditor(){
 const profile=scopeProfiles.find(x=>x.id===activeProfileId);
 el.profileName.value=profile?.name||'';el.includeRules.value=(profile?.include||[]).join('\n');el.excludeRules.value=(profile?.exclude||[]).join('\n');el.deleteProfile.disabled=!profile;
}
function renderProfiles(){
 const previous=activeProfileId;el.scopeProfile.replaceChildren();
 if(!scopeProfiles.length){const opt=document.createElement('option');opt.value='';opt.textContent=t('noProfile');el.scopeProfile.append(opt);activeProfileId=''}
 else{
  scopeProfiles.forEach(profile=>{const opt=document.createElement('option');opt.value=profile.id;opt.textContent=profile.name;el.scopeProfile.append(opt)});
  if(!scopeProfiles.some(x=>x.id===activeProfileId))activeProfileId=scopeProfiles[0].id;
  el.scopeProfile.value=activeProfileId||previous;
 }
 loadProfileEditor();
}
function renderTemplates(){
 const selected=el.templateSelect.value;el.templateSelect.replaceChildren();
 const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent=lang==='tr'?'Şablon seç':'Choose a template';el.templateSelect.append(placeholder);
 templates.forEach(item=>{const option=document.createElement('option');option.value=item.id;option.textContent=item.name;el.templateSelect.append(option)});
 if(templates.some(x=>x.id===selected))el.templateSelect.value=selected;
}
async function renderLibrary(){
 if(!storageAvailable)return;
 const data=await chrome.storage.local.get(['bountyopsCaptures']);const list=Array.isArray(data.bountyopsCaptures)?data.bountyopsCaptures:[];
 el.count.textContent=String(list.length);
 if(!list.length){el.library.textContent=t('libraryEmpty');return}
 el.library.replaceChildren();
 list.slice(0,30).forEach(item=>{
  const card=document.createElement('div');card.className='library-item';
  const title=document.createElement('b');title.textContent=item.title||item.url||'Research capture';
  const url=document.createElement('small');url.textContent=item.url||'';
  const time=document.createElement('small');time.textContent=new Date(item.createdAt||Date.now()).toLocaleString(lang);
  const copy=document.createElement('button');copy.className='secondary';copy.type='button';copy.textContent=t('libraryCopy');copy.addEventListener('click',()=>copyText(markdown(item),'copied'));
  const remove=document.createElement('button');remove.className='secondary';remove.type='button';remove.textContent=t('libraryRemove');remove.addEventListener('click',async()=>{const d=await chrome.storage.local.get(['bountyopsCaptures']);const records=Array.isArray(d.bountyopsCaptures)?d.bountyopsCaptures:[];await chrome.storage.local.set({bountyopsCaptures:records.filter(x=>x.id!==item.id)});await renderLibrary()});
  card.append(title,url,time,copy,remove);el.library.append(card);
 });
}
function capture(){
 if(!activeTab||!safeUrl)return null;
 return {id:currentCaptureId,title:String(pageTitle||'').replace(/[\r\n]+/g,' ').trim().slice(0,300),url:safeUrl,host:new URL(safeUrl).hostname,note:el.note.value.trim().slice(0,3000),selectedText:selectedText.slice(0,5000),kind:el.kind.value,scopeStatus:currentScope,scopeProfile:scopeProfiles.find(x=>x.id===activeProfileId)?.name||'',createdAt:el.capturedAt.dataset.iso||new Date().toISOString(),screenshotFile:screenshotData?screenshotFilename():''};
}
function screenshotFilename(){
 const h=safeUrl?new URL(safeUrl).hostname:'page',stamp=(el.capturedAt.dataset.iso||new Date().toISOString()).replace(/[:.]/g,'-');
 return 'bountyops-evidence-'+h.replace(/[^a-z0-9.-]/gi,'-')+'-'+stamp+'.png';
}
function markdown(c){
 const kind=c.kind==='finding'?(lang==='tr'?'Bulgu adayı':'Finding lead'):(lang==='tr'?'Varlık kaydı':'Asset reference');
 let text='# '+kind+': '+(c.title||c.host)+'\n\n';
 text+='- URL: '+c.url+'\n- Captured: '+new Date(c.createdAt).toISOString()+'\n- Scope profile: '+(c.scopeProfile||t('noProfile'))+'\n- Scope reminder: '+scopeLabel(c.scopeStatus)+'\n';
 if(c.note)text+='\n## Research note\n'+c.note+'\n';
 if(c.selectedText)text+='\n## Selected page text\n'+c.selectedText.replace(/[\r\n]+/g,' ').slice(0,5000)+'\n';
 if(c.screenshotFile)text+='\n- Screenshot file: '+c.screenshotFile+'\n';
 text+='\nScanner output is only a lead. Confirm authorization, scope, and impact manually before testing or reporting.';
 return text;
}
function bountyOpsImport(c){
 const evidence=['Captured: '+new Date(c.createdAt).toISOString(),'Scope profile: '+(c.scopeProfile||'Not selected'),'Scope reminder: '+scopeLabel(c.scopeStatus),c.selectedText?'Selected page text: '+c.selectedText:'',c.screenshotFile?'Screenshot saved separately as: '+c.screenshotFile:''].filter(Boolean).join('\n');
 if(c.kind==='asset')return JSON.stringify({host:c.host,url:c.url,source:'BountyOps Browser Companion',status:'Discovered',note:[c.note,evidence].filter(Boolean).join('\n\n'),scopeReminder:c.scopeStatus},null,2);
 return JSON.stringify({findings:[{title:c.title||'Captured page research',target:c.url,severity:'info',status:'Needs validation',source:'BountyOps Browser Companion',summary:c.note,steps:c.selectedText,evidence,verified:false,created:c.createdAt,updated:c.createdAt}]},null,2);
}
function downloadText(text,filename,type){
 const blob=new Blob([text],{type}),url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function downloadJson(){
 const c=capture();if(!c)return;
 const payload=JSON.parse(bountyOpsImport(c));
 if(c.kind==='asset')payload.capture=c;else payload.capture=c;
 downloadText(JSON.stringify(payload,null,2),'bountyops-evidence-'+c.host+'-'+c.createdAt.slice(0,10)+'.json','application/json');
 el.status.textContent=t('jsonDownloaded');
}
async function copyText(text,key){
 try{await navigator.clipboard.writeText(text);el.status.textContent=t(key)}
 catch{el.status.textContent=t('copyFailed')}
}
function queryTabs(query){
 return new Promise(resolve=>{
  let settled=false;
  const finish=tabs=>{if(settled)return;settled=true;clearTimeout(timer);resolve(Array.isArray(tabs)?tabs:null)};
  const timer=setTimeout(()=>finish(null),2000);
  const callback=tabs=>{const error=chrome.runtime?.lastError;finish(error?null:tabs)};
  try{
   const result=chrome.tabs.query(query);
   if(result&&typeof result.then==='function')result.then(finish,()=>finish(null));
   else chrome.tabs.query(query,callback);
  }catch{
   try{chrome.tabs.query(query,callback)}catch{finish(null)}
  }
 });
}
async function queryActiveTab(){
 for(const query of [{active:true,lastFocusedWindow:true},{active:true,currentWindow:true}]){
  const tabs=await queryTabs(query),tab=tabs?.[0];
  if(tab?.id&&tab.url)return tab;
 }
 return null;
}
async function readActiveTab(){
 const tab=await queryActiveTab();
 if(!tab?.url)throw new Error('noPage');
 activeTab=tab;safeUrl=redactUrl(tab.url);pageTitle=String(tab.title||new URL(safeUrl).hostname);el.reference.value=pageTitle+'\n'+safeUrl;el.pageDetected.textContent=t('detected')+' · '+new URL(safeUrl).origin;currentCaptureId=typeof crypto.randomUUID==='function'?crypto.randomUUID():String(Date.now())+'-'+Math.random().toString(36).slice(2);
 const time=new Date();el.capturedAt.dataset.iso=time.toISOString();el.capturedAt.textContent=t('capturedAt')+': '+time.toLocaleString(lang);
 [el.copyNote,el.copyJson,el.downloadJson,el.captureSelection,el.captureScreenshot].forEach(button=>button.disabled=false);
 updateScopeBadge();
}
function updateProControls(){
 const isPro=!!licenseState?.active;
 el.saveCapture.disabled=!isPro||!activeTab;el.newTemplate.disabled=!isPro;el.saveTemplate.disabled=!isPro;el.insertTemplate.disabled=!isPro;
}
async function verifyKey(key,showStatus=true){
 const config=globalThis.BOUNTYOPS_BILLING||{};
 if(!config.productId){if(showStatus)el.billing.textContent=t('activationNeedsConfig');return false}
 const form=new URLSearchParams({product_id:config.productId,license_key:key,increment_uses_count:'false'});
 if(showStatus)el.billing.textContent=t('checking');
 try{
  const response=await fetch('https://api.gumroad.com/v2/licenses/verify',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:form.toString()});
  const data=await response.json(),purchase=data.purchase||{};
  const valid=response.ok&&data.success===true&&purchase.refunded!==true&&purchase.disputed!==true&&purchase.chargebacked!==true;
  if(valid){licenseState={active:true,key,checkedAt:Date.now()};await chrome.storage.local.set({bountyopsLicense:licenseState});updateProControls();if(showStatus)el.billing.textContent=t('licenseOk');return true}
  if(showStatus)el.billing.textContent=t('licenseBad');return false;
 }catch{if(showStatus)el.billing.textContent=t('licenseOffline');return null}
}
async function loadStoredState(){
 const data=await chrome.storage.local.get(['bountyopsLanguage','bountyopsLicense','bountyopsScopeProfiles','bountyopsActiveScopeProfile','bountyopsTemplates','bountyopsTemplate']);
 storageAvailable=true;if(data.bountyopsLanguage)lang=data.bountyopsLanguage;
 licenseState=data.bountyopsLicense||null;scopeProfiles=Array.isArray(data.bountyopsScopeProfiles)?data.bountyopsScopeProfiles:[];
 activeProfileId=data.bountyopsActiveScopeProfile||'';templates=Array.isArray(data.bountyopsTemplates)?data.bountyopsTemplates:[];
 if(!templates.length&&data.bountyopsTemplate){templates=[{id:'legacy-default',name:lang==='tr'?'Eski şablon':'Previous template',body:data.bountyopsTemplate}];await chrome.storage.local.set({bountyopsTemplates:templates})}
 if(licenseState?.active&&Date.now()-Number(licenseState.checkedAt||0)>30*24*60*60*1000){verifyKey(licenseState.key,false).then(async result=>{if(result===false){licenseState=null;await chrome.storage.local.remove('bountyopsLicense')}updateProControls()}).catch(()=>{})}
 applyLanguage();updateProControls();el.key.value='';
 const configured=!!globalThis.BOUNTYOPS_BILLING?.productId&&!!globalThis.BOUNTYOPS_BILLING?.checkoutUrl;
 el.billing.textContent=licenseState?.active?t('licenseOk'):configured?'':t('configMissing');
}
async function saveProfile(){
 const name=el.profileName.value.trim(),include=parseRules(el.includeRules.value),exclude=parseRules(el.excludeRules.value);
 if(!name||!include?.length){el.status.textContent=t('profileRequired');return}
 if(!exclude){el.status.textContent=t('invalidRules');return}
 const existing=scopeProfiles.find(p=>p.id===activeProfileId);
 if(!existing&&!licenseState?.active&&scopeProfiles.length>=1){el.billing.textContent=t('profileLimit');el.status.textContent=t('proRequired');return}
 const profile={id:existing?.id||crypto.randomUUID(),name:name.slice(0,80),include,exclude,updatedAt:new Date().toISOString()};
 if(existing)scopeProfiles=scopeProfiles.map(p=>p.id===existing.id?profile:p);else{scopeProfiles=[profile,...scopeProfiles];activeProfileId=profile.id}
 await chrome.storage.local.set({bountyopsScopeProfiles:scopeProfiles,bountyopsActiveScopeProfile:activeProfileId});
 renderProfiles();updateScopeBadge();el.scopeEditor.open=false;el.status.textContent=t('profileSaved');
}
async function deleteProfile(){
 if(!scopeProfiles.some(p=>p.id===activeProfileId))return;
 if(!confirm(lang==='tr'?'Bu yerel kapsam profili silinsin mi?':'Delete this local scope profile?'))return;
 scopeProfiles=scopeProfiles.filter(p=>p.id!==activeProfileId);activeProfileId=scopeProfiles[0]?.id||'';
 await chrome.storage.local.set({bountyopsScopeProfiles:scopeProfiles,bountyopsActiveScopeProfile:activeProfileId});
 renderProfiles();updateScopeBadge();el.status.textContent=t('profileDeleted');
}
function startNewProfile(){
 if(!licenseState?.active&&scopeProfiles.length>=1){el.billing.textContent=t('profileLimit');el.status.textContent=t('proRequired');return}
 activeProfileId='';el.scopeProfile.value='';el.profileName.value='';el.includeRules.value='';el.excludeRules.value='';
 el.deleteProfile.disabled=true;el.scopeEditor.open=true;el.profileName.focus();
}
async function captureSelection(){
 if(!activeTab)return;
 try{
  const result=await chrome.scripting.executeScript({target:{tabId:activeTab.id},func:()=>{const s=window.getSelection();return s?String(s).trim().slice(0,5000):''}});
  selectedText=String(result?.[0]?.result||'').trim();
  if(!selectedText){el.status.textContent=t('selectionEmpty');return}
  el.selectedText.hidden=false;document.querySelector('.selected-label').hidden=false;el.selectedText.value=selectedText;el.status.textContent=t('selectionCaptured');
 }catch{el.status.textContent=t('selectionEmpty')}
}
async function captureScreenshot(){
 if(!activeTab)return;
 try{screenshotData=await chrome.tabs.captureVisibleTab(activeTab.windowId,{format:'png'});el.screenshotPreview.src=screenshotData;el.screenshotPreview.hidden=false;el.downloadScreenshot.disabled=false;el.status.textContent=t('screenshotCaptured')}
 catch{el.status.textContent=t('screenshotFailed')}
}
function downloadScreenshot(){
 if(!screenshotData)return;
 const link=document.createElement('a');link.href=screenshotData;link.download=screenshotFilename();link.click();el.status.textContent=t('screenshotDownloaded');
}
async function saveCapture(){
 if(!licenseState?.active){el.status.textContent=t('proRequired');return}
 const c=capture();if(!c)return;
 try{
  const data=await chrome.storage.local.get(['bountyopsCaptures']),list=Array.isArray(data.bountyopsCaptures)?data.bountyopsCaptures:[];
  await chrome.storage.local.set({bountyopsCaptures:[c,...list.filter(x=>x.id!==c.id)].slice(0,200)});
  el.status.textContent=t('saved');await renderLibrary();
 }catch{el.status.textContent=t('storageError')}
}
async function saveTemplate(){
 if(!licenseState?.active){el.status.textContent=t('proRequired');return}
 const name=el.templateName.value.trim(),body=el.template.value.trim().slice(0,3000);
 if(!name||!body){el.status.textContent=t('writeTemplate');return}
 const id=el.templateSelect.value||crypto.randomUUID(),previous=templates.find(x=>x.id===id);
 if(!previous&&templates.length>=20){el.status.textContent=t('proRequired');return}
 const item={id,name:name.slice(0,80),body,updatedAt:new Date().toISOString()};
 templates=previous?templates.map(x=>x.id===id?item:x):[item,...templates];
 await chrome.storage.local.set({bountyopsTemplates:templates});renderTemplates();el.templateSelect.value=id;el.status.textContent=t('templateSaved');
}
function newTemplate(){
 if(!licenseState?.active){el.status.textContent=t('proRequired');return}
 el.templateSelect.value='';el.templateName.value='';el.template.value='';el.templateName.focus();
}
async function insertTemplate(){
 if(!licenseState?.active){el.status.textContent=t('proRequired');return}
 const item=templates.find(x=>x.id===el.templateSelect.value);if(!item){el.status.textContent=t('templateEmpty');return}
 const c=capture();if(!c)return;
 const text=item.body.replaceAll('{{title}}',c.title).replaceAll('{{url}}',c.url).replaceAll('{{date}}',c.createdAt.slice(0,10)).replaceAll('{{selection}}',c.selectedText).replaceAll('{{scope}}',scopeLabel(c.scopeStatus));
 el.note.value=(el.note.value.trim()?el.note.value.trim()+'\n\n':'')+text;el.status.textContent=t('templateInserted');
}
async function clearLocalData(){
 if(!confirm(t('clearConfirm')))return;
 await chrome.storage.local.remove(['bountyopsLicense','bountyopsCaptures','bountyopsTemplates','bountyopsTemplate']);
 licenseState=null;templates=[];el.key.value='';el.templateName.value='';el.template.value='';renderTemplates();updateProControls();
 el.billing.textContent=t('configMissing');el.status.textContent=t('cleared');await renderLibrary();
}

function installSubdomainDiscovery(){
 const details=el.scopeEditor,anchor=details?.querySelector('.help');if(!details||!anchor)return;
 const card=document.createElement('section');card.className='evidence-card';card.style.marginTop='10px';
 const title=document.createElement('b');title.textContent=lang==='tr'?'Pro · Pasif alt alan adı keşfi':'Pro · Passive subdomain discovery';
 const input=document.createElement('input');input.type='text';input.placeholder='example.com';input.autocomplete='off';input.setAttribute('aria-label',title.textContent);input.style.marginTop='7px';
 const run=document.createElement('button');run.type='button';run.className='secondary full';run.textContent=lang==='tr'?'crt.sh ile keşfet':'Discover from crt.sh';run.style.marginTop='7px';
 const note=document.createElement('p');note.className='help';note.textContent=lang==='tr'?'Yalnızca herkese açık sertifika kayıtları sorgulanır. Alan adı crt.sh servisine gönderilir. Sonuçlar eski olabilir ve kapsam izni anlamına gelmez.':'Queries public certificate records only. The domain is sent to crt.sh. Results can be stale and do not mean in-scope.';
 const output=document.createElement('textarea');output.rows=4;output.readOnly=true;output.hidden=true;output.style.marginTop='7px';
 const add=document.createElement('button');add.type='button';add.className='secondary full';add.textContent=lang==='tr'?'Sonuçları izinli alanlara ekle':'Add results to allowed hosts';add.hidden=true;add.style.marginTop='7px';
 const status=document.createElement('p');status.className='help';status.setAttribute('role','status');
 card.append(title,input,run,note,output,add,status);anchor.insertAdjacentElement('afterend',card);
 let hosts=[];
 run.addEventListener('click',async()=>{
  if(!licenseState?.active){status.textContent=t('proRequired');return}
  const root=normalizeHost(input.value);if(!root||!root.includes('.')){status.textContent=lang==='tr'?'example.com gibi kök bir alan adı gir.':'Enter a root domain such as example.com.';return}
  run.disabled=true;output.hidden=true;add.hidden=true;status.textContent=lang==='tr'?'crt.sh sorgulanıyor…':'Querying crt.sh…';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
  try{const response=await fetch('https://crt.sh/?q='+encodeURIComponent('%.'+root)+'&output=json',{signal:controller.signal,cache:'no-store'});if(!response.ok)throw Error('http');const rows=await response.json();if(!Array.isArray(rows))throw Error('format');hosts=[...new Set(rows.flatMap(row=>String(row.name_value||row.common_name||'').split(/[\\n,]/)).map(x=>x.trim().toLowerCase().replace(/^\\*\\./,'')).filter(x=>x!==root&&x.endsWith('.'+root)&&normalizeHost(x)===x))].sort().slice(0,1000);output.value=hosts.join('\\n');output.hidden=!hosts.length;add.hidden=!hosts.length;status.textContent=hosts.length?(lang==='tr'?hosts.length+' alt alan adı bulundu. Eklemden önce gözden geçir.':'Found '+hosts.length+' subdomains. Review before adding.'):(lang==='tr'?'Kayıt bulunamadı.':'No certificate names found.');}
  catch{status.textContent=lang==='tr'?'crt.sh yanıt vermedi veya sonuç okunamadı; sonra tekrar dene.':'crt.sh did not respond or returned unreadable data; retry later.'}
  finally{clearTimeout(timer);run.disabled=false}
 });
 add.addEventListener('click',()=>{const current=el.includeRules.value.split(/[\\n,]+/).map(x=>x.trim()).filter(Boolean),seen=new Set(current.map(x=>x.toLowerCase())),before=seen.size;hosts.forEach(x=>seen.add(x));el.includeRules.value=[...seen].join('\\n');status.textContent=lang==='tr'?'Listeye '+(seen.size-before)+' alan adı eklendi. Kalıcı olması için profili kaydet.':'Added '+(seen.size-before)+' hosts. Save the scope profile to keep them.'});
}
installSubdomainDiscovery();
el.language.addEventListener('change',async()=>{lang=el.language.value;await chrome.storage.local.set({bountyopsLanguage:lang});applyLanguage()});
el.scopeProfile.addEventListener('change',async()=>{activeProfileId=el.scopeProfile.value;await chrome.storage.local.set({bountyopsActiveScopeProfile:activeProfileId});loadProfileEditor();updateScopeBadge()});
el.newProfile.addEventListener('click',startNewProfile);el.saveProfile.addEventListener('click',saveProfile);el.deleteProfile.addEventListener('click',deleteProfile);
el.kind.addEventListener('change',()=>{el.status.textContent=''});
el.copyNote.addEventListener('click',()=>{const c=capture();if(c)copyText(markdown(c),'copied')});
el.copyJson.addEventListener('click',()=>{const c=capture();if(c)copyText(bountyOpsImport(c),'jsonCopied')});
el.downloadJson.addEventListener('click',downloadJson);el.captureSelection.addEventListener('click',captureSelection);
el.captureScreenshot.addEventListener('click',captureScreenshot);el.downloadScreenshot.addEventListener('click',downloadScreenshot);
el.saveCapture.addEventListener('click',saveCapture);el.newTemplate.addEventListener('click',newTemplate);
el.templateSelect.addEventListener('change',()=>{const item=templates.find(x=>x.id===el.templateSelect.value);el.templateName.value=item?.name||'';el.template.value=item?.body||''});
el.saveTemplate?.addEventListener('click',saveTemplate);el.insertTemplate?.addEventListener('click',insertTemplate);el.clearLocal?.addEventListener('click',clearLocalData);
el.buy?.addEventListener('click',()=>{const url=globalThis.BOUNTYOPS_BILLING?.checkoutUrl;if(!url){if(el.billing)el.billing.textContent=t('configMissing');return}chrome.tabs.create({url})});
el.activate?.addEventListener('click',async()=>{const key=el.key?.value.trim();if(!key){if(el.billing)el.billing.textContent=t('licenseMissing');return}await verifyKey(key,true)});

(async()=>{try{await readActiveTab()}catch(error){const message=error.message==='webOnly'?'webOnly':'noPage';pageDetectFailed=true;el.reference.value=t(message);el.pageDetected.textContent=t('detectFailed');el.status.textContent=t(message)}try{await loadStoredState();applyLanguage();await renderLibrary()}catch{el.status.textContent=t('storageError')}})();
