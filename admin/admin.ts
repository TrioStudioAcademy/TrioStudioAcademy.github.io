import QRCode from 'qrcode';

type TeamUser = {id:string;full_name_fa:string;full_name_en:string;role:string;username:string|null;status:string;active_session_count:number;unused_recovery_codes:number};
type Project = {id:string;slug:string;title_fa:string;title_en:string;description_fa:string;description_en:string;category_fa:string;category_en:string;tags_json:string;status:string;sort_order:number;created_by:string;creator_name:string;coverAssetId:string;gallery:{previewAssetId:string;previewName:string;previewStatus:string;downloadAssetIds:string[]}[];action_mode:string};
type Asset = {id:string;original_name:string;extension:string;content_type:string;byte_size:number;validation_status:string;scan_status:string;publication_status:string;storage_provider:string;deletion_status:string;active_content:number;created_at:number;review_note:string|null;created_by:string;uploader_name:string};

const $ = <T extends HTMLElement>(selector:string,root:ParentNode=document):T => {
  const element=root.querySelector(selector);
  if(!element) throw new Error(`Required UI element missing: ${selector}`);
  return element as T;
};
const appConfig=(window as any).TRIO_CONFIG||{};
const apiBase=String(appConfig.apiBase||'').replace(/\/$/,'');
const turnstileSiteKey=String(appConfig.turnstileSiteKey||'');
let turnstileReady:Promise<void>|null=null;
let turnstileWidgetId:string|number|null=null;
let csrfToken='';
let currentUser:any=null;
let currentSessionType:'standard'|'recovery'='standard';
let projects:Project[]=[];
let canReorderProjects=false;
let assets:Asset[]=[];
let users:TeamUser[]=[];
let editingProject:Project|null=null;
let busy=false;


async function getTurnstileToken(action:string):Promise<string|undefined>{
  if(!turnstileSiteKey) return undefined;
  const w=window as any;
  if(!w.turnstile){
    if(!turnstileReady){
      turnstileReady=new Promise<void>((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async=true;script.defer=true;
        script.onload=()=>resolve();script.onerror=()=>reject(new Error('بارگذاری Turnstile ناموفق بود.'));
        document.head.append(script);
      });
    }
    await turnstileReady;
  }
  const host=$<HTMLDivElement>('#turnstile-container');
  return new Promise<string>((resolve,reject)=>{
    let settled=false;
    const fail=(message:string)=>{if(!settled){settled=true;reject(new Error(message));}};
    const callback=(token:string)=>{
      if(settled) return; settled=true;
      try{w.turnstile.reset(turnstileWidgetId);}catch{}
      resolve(token);
    };
    if(turnstileWidgetId===null){
      turnstileWidgetId=w.turnstile.render(host,{sitekey:turnstileSiteKey,size:'invisible',execution:'execute',callback,'error-callback':()=>fail('اعتبارسنجی Turnstile ناموفق بود.'),'expired-callback':()=>fail('توکن Turnstile منقضی شد.'),'timeout-callback':()=>fail('اعتبارسنجی Turnstile زمان‌بر شد.')});
    }else{
      w.turnstile.reset(turnstileWidgetId);
      w.turnstile.remove(turnstileWidgetId);
      turnstileWidgetId=w.turnstile.render(host,{sitekey:turnstileSiteKey,size:'invisible',execution:'execute',callback,'error-callback':()=>fail('اعتبارسنجی Turnstile ناموفق بود.'),'expired-callback':()=>fail('توکن Turnstile منقضی شد.'),'timeout-callback':()=>fail('اعتبارسنجی Turnstile زمان‌بر شد.')});
    }
    w.turnstile.execute(turnstileWidgetId,{action});
    window.setTimeout(()=>fail('اعتبارسنجی Turnstile پایان نیافت؛ دوباره تلاش کنید.'),20000);
  });
}

function toast(message:string, bad=false){
  const box=$<HTMLDivElement>('#toast');
  box.textContent=message;
  box.style.borderColor=bad?'rgba(248,113,113,.4)':'rgba(52,211,153,.3)';
  box.classList.add('show');
  window.setTimeout(()=>box.classList.remove('show'),3600);
}
function setBusy(button:HTMLButtonElement|HTMLInputElement, value:boolean, label?:string){
  button.disabled=value;
  if(button instanceof HTMLButtonElement && label) button.textContent=label;
}
async function api(path:string,options:RequestInit={},csrf=true):Promise<any>{
  if(!apiBase || apiBase.includes('REPLACE-WITH-WORKER')) throw new Error('آدرس API در assets/app-config.js تنظیم نشده است.');
  const headers=new Headers(options.headers||{});
  if(options.body && !(options.body instanceof FormData) && !(options.body instanceof Blob)) headers.set('Content-Type','application/json');
  // Every authenticated /api/* request, including GET admin reads, is CSRF-bound by the Worker.
  if(csrf && csrfToken) headers.set('X-CSRF-Token',csrfToken);
  const response=await fetch(`${apiBase}${path}`,{...options,headers,credentials:'include'});
  const type=response.headers.get('Content-Type')||'';
  const payload=type.includes('application/json')?await response.json():null;
  if(!response.ok) throw new Error(payload?.error||`خطای سرور (${response.status})`);
  return payload;
}
async function getCsrf(){
  const response=await api('/api/auth/csrf',{method:'GET'},false);
  csrfToken=response.csrfToken;
  currentSessionType=response.sessionType;
}
let activeAssetPreviewUrl:string|null=null;

function releaseAssetPreviewUrl(){
  if(activeAssetPreviewUrl){
    URL.revokeObjectURL(activeAssetPreviewUrl);
    activeAssetPreviewUrl=null;
  }
}

function showModal(content:HTMLElement|string){
  releaseAssetPreviewUrl();
  const modal=$<HTMLDivElement>('#modal');
  const target=$<HTMLDivElement>('#modalContent');
  target.replaceChildren();
  if(typeof content==='string') target.textContent=content; else target.append(content);
  modal.hidden=false;
}
function hideModal(){
  releaseAssetPreviewUrl();
  $('#modal').hidden=true;
  $('#modalContent').replaceChildren();
}
async function displayEnrollment(enrollment:any,title='راه‌اندازی Authenticator'){
  const wrap=document.createElement('div');
  const h=document.createElement('h2'); h.textContent=title; wrap.append(h);
  const p=document.createElement('p'); p.className='muted'; p.textContent='این QR و کلید فقط در همین فرایند نمایش داده می‌شوند. آن را فقط به صاحب حساب نشان دهید و در پیام عمومی یا تصویر اشتراکی قرار ندهید.'; wrap.append(p);
  const qr=document.createElement('div'); qr.className='qr-wrap';
  const canvas=document.createElement('canvas'); qr.append(canvas); wrap.append(qr);
  try { await QRCode.toCanvas(canvas,enrollment.otpauthUri,{width:240,margin:1,errorCorrectionLevel:'M'}); }
  catch { const fallback=document.createElement('p'); fallback.textContent='QR ساخته نشد؛ کلید دستی را در Authenticator وارد کنید.'; qr.append(fallback); }
  const username=document.createElement('p'); username.textContent=`نام کاربری: ${enrollment.username}`; wrap.append(username);
  const keyLabel=document.createElement('p'); keyLabel.textContent='کلید دستی راه‌اندازی'; wrap.append(keyLabel);
  const key=document.createElement('div'); key.className='secret-box'; key.textContent=enrollment.manualSetupKey; wrap.append(key);
  if(enrollment.enrollmentToken){
    const tokenLabel=document.createElement('p'); tokenLabel.textContent='توکن دعوت یک‌بارمصرف'; wrap.append(tokenLabel);
    const token=document.createElement('div'); token.className='secret-box'; token.textContent=enrollment.enrollmentToken; wrap.append(token);
  }
  const expires=document.createElement('p'); expires.className='muted'; expires.textContent=`اعتبار تا ${new Date(enrollment.expiresAt*1000).toLocaleString()}`; wrap.append(expires);
  const copy=document.createElement('button'); copy.className='btn ghost'; copy.textContent='کپی اطلاعات راه‌اندازی';
  copy.addEventListener('click',async()=>{
    const text=`Username: ${enrollment.username}\nSetup key: ${enrollment.manualSetupKey}\n${enrollment.enrollmentToken ? `Enrollment token: ${enrollment.enrollmentToken}\n` : ''}OTP Auth URI: ${enrollment.otpauthUri}`;
    try { await navigator.clipboard.writeText(text); toast('اطلاعات راه‌اندازی کپی شد. با امنیت نگهداری کنید.'); } catch { toast('کپی خودکار در این مرورگر در دسترس نیست.',true); }
  });
  wrap.append(copy);
  const close=document.createElement('p'); close.className='field-help'; close.textContent='پس از بستن این پنجره، این اطلاعات دوباره از سرور قابل بازیابی نیستند. برای تکمیل فعال‌سازی، حساب باید کد معتبر شش‌رقمی تولید کند.'; wrap.append(close);
  showModal(wrap);
}
function displayRecoveryCodes(codes:string[]){
  const wrap=document.createElement('div');
  const title=document.createElement('h2'); title.textContent='کدهای بازیابی یک‌بارمصرف'; wrap.append(title);
  const warning=document.createElement('p'); warning.className='muted'; warning.textContent='این کدها فقط اکنون نمایش داده شده‌اند. هر کد یک بار قابل استفاده است. آن‌ها را خارج از گوشی Authenticator و در محل امن آفلاین نگهداری کنید.'; wrap.append(warning);
  const grid=document.createElement('div'); grid.className='recovery-codes';
  codes.forEach((code)=>{const node=document.createElement('code');node.textContent=code;grid.append(node);});
  wrap.append(grid);
  const copy=document.createElement('button');copy.className='btn ghost';copy.textContent='کپی کدها';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(codes.join('\n'));toast('کدهای بازیابی کپی شدند.');}catch{toast('کپی خودکار ممکن نیست.',true);}});wrap.append(copy);
  const done=document.createElement('button');done.className='btn primary';done.textContent='کدها را ذخیره کردم';done.style.marginInlineStart='8px';done.addEventListener('click',()=>{hideModal();if(currentUser)showDashboard();});wrap.append(done);
  showModal(wrap);
}
function switchAuthTab(name:string){
  document.querySelectorAll<HTMLElement>('[data-auth-tab]').forEach((button)=>button.classList.toggle('active',button.dataset.authTab===name));
  $('#loginForm').hidden=name!=='login';$('#recoverForm').hidden=name!=='recover';$('#enrollForm').hidden=name!=='enroll';
}
function showAuth(){
  $('#authPanel').hidden=false;$('#dashboard').hidden=true;$('#logoutBtn').hidden=true;$('#identity').textContent='';
  $('#bootstrapBox').hidden=false;
}
function showDashboard(){
  if(currentSessionType==='recovery') { showRecoveryWorkspace(); return; }
  $('#authPanel').hidden=true;$('#dashboard').hidden=false;$('#logoutBtn').hidden=false;
  $('#identity').textContent=currentUser?.fullNameEn||currentUser?.full_name_en||'';
  $('#welcomeText').textContent=`${currentUser?.fullNameFa||currentUser?.full_name_fa||''} · ${currentUser?.username||''}`;
  const owner=currentUser?.role==='owner';
  $('#roleBadge').textContent=owner?'Owner / Super Administrator':'Portfolio Contributor';
  $('#statRole').textContent=owner?'مالک':'مشارکت‌کننده';
  document.querySelectorAll<HTMLElement>('.owner-only').forEach(el=>el.hidden=!owner);
  loadDashboard();
}
function showRecoveryWorkspace(){
  $('#authPanel').hidden=false;$('#dashboard').hidden=true;$('#logoutBtn').hidden=false;
  $('#identity').textContent='Authenticator recovery';
  const panel=document.createElement('div');
  const h=document.createElement('h2');h.textContent='بازیابی امن حساب';panel.append(h);
  const p=document.createElement('p');p.className='muted';p.textContent='این نشست فقط اجازه ثبت Authenticator جدید را دارد و به پروژه‌ها، فایل‌ها یا مدیریت تیم دسترسی ندارد.';panel.append(p);
  const button=document.createElement('button');button.className='btn primary';button.textContent='ساخت کلید Authenticator جدید';
  button.addEventListener('click',async()=>{
    try { const result=await api('/api/auth/recovery/reenroll',{method:'POST',body:'{}'}); await displayEnrollment({username:result.username,manualSetupKey:result.manualSetupKey,otpauthUri:result.otpauthUri,expiresAt:result.expiresAt},'ثبت Authenticator جدید'); }
    catch(e){toast((e as Error).message,true);}
  });panel.append(button);
  const form=document.createElement('form');form.className='auth-form';form.style.marginTop='20px';
  const label=document.createElement('label');label.textContent='کد شش‌رقمی Authenticator جدید';
  const code=document.createElement('input');code.name='code';code.inputMode='numeric';code.pattern='[0-9]{6}';code.maxLength=6;code.required=true;label.append(code);form.append(label);
  const submit=document.createElement('button');submit.className='btn secondary';submit.textContent='تأیید و پایان بازیابی';form.append(submit);
  form.addEventListener('submit',async(e)=>{e.preventDefault();try{const result=await api('/api/auth/recovery/complete',{method:'POST',body:JSON.stringify({code:code.value})});csrfToken=result.csrfToken;currentSessionType='standard';const me=await api('/api/auth/me',{method:'GET'},false);currentUser=me.user;currentSessionType=me.sessionType;displayRecoveryCodes(result.recoveryCodes);}catch(err){toast((err as Error).message,true);}});
  panel.append(form);showModal(panel);
}
async function initializeSession(){
  try{
    const me=await api('/api/auth/me',{method:'GET'},false);
    currentUser=me.user;currentSessionType=me.sessionType;
    await getCsrf();
    showDashboard();
  }catch{showAuth();}
}
async function loadDashboard(){
  try{
    await Promise.all([loadProjects(),loadAssets()]);
    if(currentUser.role==='owner') await Promise.all([loadUsers(),loadEvents(),loadSettings()]);
    updateStats();
  }catch(e){toast((e as Error).message,true);}
}
function updateStats(){
  $('#statProjects').textContent=String(projects.length);
  $('#statPending').textContent=String(assets.filter(a=>a.publication_status==='pending_review').length);
}
function statusBadge(status:string){const el=document.createElement('span');el.className=`status ${status}`;el.textContent=status;return el;}
function actionButton(label:string,action:()=>void,kind='ghost'){
  const button=document.createElement('button');button.className=`btn ${kind}`;button.type='button';button.textContent=label;button.addEventListener('click',action);return button;
}
function emptyList(target:HTMLElement,message:string){const p=document.createElement('p');p.className='muted';p.textContent=message;target.replaceChildren(p);}
async function loadProjects(){
  const data=await api('/api/admin/projects');projects=data.projects||[];canReorderProjects=Boolean(data.canReorder);
  const list=$<HTMLDivElement>('#projectList');list.replaceChildren();
  if(!projects.length){emptyList(list,'هنوز پروژه‌ای ثبت نشده است.');return;}
  for(const project of projects){
    const card=document.createElement('article');card.className='item-card';
    const main=document.createElement('div');main.className='item-main';
    const title=document.createElement('strong');title.textContent=`${project.title_fa} / ${project.title_en}`;main.append(title);
    const meta=document.createElement('div');meta.className='item-meta';meta.textContent=`${project.slug} · ${project.creator_name||'Team'} · ترتیب ${project.sort_order}`;main.append(meta);
    main.append(statusBadge(project.status));card.append(main);
    const actions=document.createElement('div');actions.className='item-actions';
    if(currentUser.role==='owner' || (project.created_by===currentUser.id && ['draft','pending_review'].includes(project.status))) actions.append(actionButton('ویرایش',()=>editProject(project)));
    if(project.status==='draft' || project.status==='pending_review') actions.append(actionButton('ارسال برای بررسی',()=>projectAction(project.id,'submit'),'secondary'));
    if(canReorderProjects && (currentUser.role==='owner' || (project.created_by===currentUser.id && ['draft','pending_review'].includes(project.status)))){
      const movable=currentUser.role==='owner'?projects:projects.filter(p=>p.created_by===currentUser.id && ['draft','pending_review'].includes(p.status));
      const position=movable.findIndex(p=>p.id===project.id);
      if(position>0) actions.append(actionButton('↑ بالاتر',()=>moveProject(project.id,-1)));
      if(position>=0 && position<movable.length-1) actions.append(actionButton('↓ پایین‌تر',()=>moveProject(project.id,1)));
    }
    if(currentUser.role==='owner'){
      if(project.status!=='published') actions.append(actionButton('انتشار',()=>projectAction(project.id,'publish'),'primary'));
      else actions.append(actionButton('لغو انتشار',()=>projectAction(project.id,'unpublish')));
      actions.append(actionButton('بایگانی',()=>projectAction(project.id,'archive')));
      actions.append(actionButton('حذف',()=>deleteProject(project.id),'danger'));
    }
    card.append(actions);list.append(card);
  }
}
async function moveProject(id:string,direction:-1|1){
  const movable=currentUser.role==='owner'? [...projects] : projects.filter(p=>p.created_by===currentUser.id && ['draft','pending_review'].includes(p.status));
  const index=movable.findIndex(p=>p.id===id);const target=index+direction;
  if(index<0 || target<0 || target>=movable.length) return;
  [movable[index],movable[target]]=[movable[target],movable[index]];
  try{
    await api('/api/admin/projects/reorder',{method:'POST',body:JSON.stringify({orderedIds:movable.map(p=>p.id)})});
    toast('ترتیب پروژه‌ها ذخیره شد.');await loadProjects();
  }catch(e){toast((e as Error).message,true);}
}
async function projectAction(id:string,action:string){
  try{await api(`/api/admin/projects/${encodeURIComponent(id)}/${action}`,{method:'POST',body:'{}'});toast('وضعیت پروژه بروزرسانی شد.');await loadProjects();}
  catch(e){toast((e as Error).message,true);}
}
async function deleteProject(id:string){
  if(!confirm('این پروژه از پایگاه داده حذف شود؟ فایل‌های R2 به‌صورت خودکار پاک نمی‌شوند تا از حذف ناخواسته فایل مشترک جلوگیری شود.'))return;
  try{await api(`/api/admin/projects/${encodeURIComponent(id)}`,{method:'DELETE'});toast('پروژه حذف شد.');await loadProjects();}
  catch(e){toast((e as Error).message,true);}
}
function existingGallerySnapshot():any[]{
  try{return JSON.parse(($<HTMLInputElement>('#projectForm [name="existingGalleryJson"]')).value||'[]');}catch{return [];}
}
function addGalleryUploadRow(){
  const container=$<HTMLDivElement>('#galleryUploadRows');
  const row=document.createElement('div');row.className='gallery-upload-row';
  const targetLabel=document.createElement('label');targetLabel.textContent='اتصال این ردیف به';
  const target=document.createElement('select');target.className='gallery-target';
  const addOption=(value:string,label:string)=>{const option=document.createElement('option');option.value=value;option.textContent=label;target.append(option);};
  addOption('__new__','پیش‌نمایش جدید (از فایل زیر)');
  addOption('__cover__','تصویر کاور فعلی پروژه');
  for(const item of existingGallerySnapshot()) addOption(item.previewAssetId,`پیش‌نمایش موجود: ${item.previewName||item.previewAssetId}`);
  targetLabel.append(target);
  const previewLabel=document.createElement('label');previewLabel.textContent='فایل پیش‌نمایش جدید (اختیاری برای هدف‌های موجود)';
  const preview=document.createElement('input');preview.type='file';preview.className='gallery-preview-file';preview.accept='.jpg,.jpeg,.png,.webp,.gif,.mp4,.webm,.mov';previewLabel.append(preview);
  const downloadsLabel=document.createElement('label');downloadsLabel.textContent='فایل‌های دانلودی وابسته به این پیش‌نمایش';
  const downloads=document.createElement('input');downloads.type='file';downloads.className='gallery-download-files';downloads.multiple=true;downloadsLabel.append(downloads);
  const remove=document.createElement('button');remove.type='button';remove.className='btn danger';remove.textContent='حذف ردیف';remove.addEventListener('click',()=>row.remove());
  row.append(targetLabel,previewLabel,downloadsLabel,remove);container.append(row);
}
function resetProjectForm(){
  const form=$<HTMLFormElement>('#projectForm');form.reset();
  (form.elements.namedItem('projectId') as HTMLInputElement).value='';
  (form.elements.namedItem('existingCoverAssetId') as HTMLInputElement).value='';
  (form.elements.namedItem('existingGalleryJson') as HTMLInputElement).value='[]';
  (form.elements.namedItem('sortOrder') as HTMLInputElement).value='1000';
  $<HTMLDivElement>('#galleryUploadRows').replaceChildren();
  editingProject=null;$('#projectFormTitle').textContent='ثبت پروژه جدید';
}
function editProject(project:Project){
  editingProject=project;
  const form=$<HTMLFormElement>('#projectForm');
  (form.elements.namedItem('projectId') as HTMLInputElement).value=project.id;
  (form.elements.namedItem('existingCoverAssetId') as HTMLInputElement).value=project.coverAssetId;
  (form.elements.namedItem('existingGalleryJson') as HTMLInputElement).value=JSON.stringify(project.gallery||[]);
  (form.elements.namedItem('sortOrder') as HTMLInputElement).value=String(project.sort_order);
  (form.elements.namedItem('titleFa') as HTMLInputElement).value=project.title_fa;
  (form.elements.namedItem('titleEn') as HTMLInputElement).value=project.title_en;
  (form.elements.namedItem('categoryFa') as HTMLInputElement).value=project.category_fa;
  (form.elements.namedItem('categoryEn') as HTMLInputElement).value=project.category_en;
  (form.elements.namedItem('descriptionFa') as HTMLTextAreaElement).value=project.description_fa;
  (form.elements.namedItem('descriptionEn') as HTMLTextAreaElement).value=project.description_en;
  let tags:string[]=[];try{tags=JSON.parse(project.tags_json||'[]');}catch{}
  (form.elements.namedItem('tags') as HTMLInputElement).value=tags.join(', ');
  $('#projectFormTitle').textContent=`ویرایش: ${project.title_fa}`;form.hidden=false;form.scrollIntoView({behavior:'smooth',block:'start'});
}
async function uploadFile(file:File):Promise<string>{
  if(file.size<=0 || file.size>=25_000_000) throw new Error(`حجم فایل ${file.name} باید کمتر از ۲۵٬۰۰۰٬۰۰۰ بایت باشد.`);
  const turnstileToken=await getTurnstileToken('asset_upload');const headers:Record<string,string>={'X-File-Name':encodeURIComponent(file.name),'Content-Type':file.type||'application/octet-stream'};if(turnstileToken)headers['X-Turnstile-Token']=turnstileToken;const result=await api('/api/admin/uploads',{method:'POST',headers,body:file});
  return result.asset.id;
}
async function readProjectForm(shouldSubmit:boolean){
  const form=$<HTMLFormElement>('#projectForm');
  const val=(name:string)=>(form.elements.namedItem(name) as HTMLInputElement|HTMLTextAreaElement).value.trim();
  const projectId=val('projectId');
  const coverFile=(form.elements.namedItem('coverFile') as HTMLInputElement).files?.[0];
  let coverAssetId=val('existingCoverAssetId');
  if(coverFile) coverAssetId=await uploadFile(coverFile);
  if(!coverAssetId) throw new Error('تصویر کاور پروژه را انتخاب کنید.');
  let gallery:any[]=[];try{gallery=JSON.parse(val('existingGalleryJson')||'[]');}catch{}
  const rows=Array.from($<HTMLDivElement>('#galleryUploadRows').querySelectorAll<HTMLElement>('.gallery-upload-row'));
  for(const row of rows){
    const target=row.querySelector<HTMLSelectElement>('.gallery-target')?.value||'__new__';
    const previewFile=row.querySelector<HTMLInputElement>('.gallery-preview-file')?.files?.[0];
    const downloads=Array.from(row.querySelector<HTMLInputElement>('.gallery-download-files')?.files||[]);
    if(!previewFile && !downloads.length) continue;
    let targetId=target;
    if(target==='__new__'){
      if(!previewFile) throw new Error('برای ردیف «پیش‌نمایش جدید»، ابتدا فایل پیش‌نمایش را انتخاب کنید.');
      targetId=await uploadFile(previewFile);
      gallery.push({previewAssetId:targetId,downloadAssetIds:[]});
    }else{
      if(previewFile) throw new Error('برای پیش‌نمایش موجود یا کاور، فایل پیش‌نمایش تازه انتخاب نکنید؛ هدف را روی «پیش‌نمایش جدید» قرار دهید.');
      if(target==='__cover__'){
        targetId=coverAssetId;
        if(!gallery.some(item=>item.previewAssetId===targetId)) gallery.push({previewAssetId:targetId,downloadAssetIds:[]});
      }
      if(!gallery.some(item=>item.previewAssetId===targetId)) throw new Error('پیش‌نمایش انتخاب‌شده دیگر در این پروژه موجود نیست.');
    }
    const uploaded=[] as string[];
    for(const file of downloads) uploaded.push(await uploadFile(file));
    const existing=gallery.find(item=>item.previewAssetId===targetId);
    if(existing) existing.downloadAssetIds=[...(existing.downloadAssetIds||[]),...uploaded];
  }
  const sortOrderField=form.elements.namedItem('sortOrder') as HTMLInputElement;
  const parsedOrder=Number(sortOrderField?.value||1000);
  if(!Number.isSafeInteger(parsedOrder)||Math.abs(parsedOrder)>1_000_000) throw new Error('ترتیب نمایش باید عدد صحیح بین منفی یک میلیون تا مثبت یک میلیون باشد.');
  const payload={titleFa:val('titleFa'),titleEn:val('titleEn'),descriptionFa:val('descriptionFa'),descriptionEn:val('descriptionEn'),categoryFa:val('categoryFa'),categoryEn:val('categoryEn'),tags:val('tags').split(',').map((x)=>x.trim()).filter(Boolean),coverAssetId,gallery,sortOrder:parsedOrder};
  let id=projectId;
  if(projectId) await api(`/api/admin/projects/${encodeURIComponent(projectId)}`,{method:'PATCH',body:JSON.stringify(payload)});
  else {const created=await api('/api/admin/projects',{method:'POST',body:JSON.stringify(payload)});id=created.id;}
  if(shouldSubmit && id) await api(`/api/admin/projects/${encodeURIComponent(id)}/submit`,{method:'POST',body:'{}'});
  toast(shouldSubmit?'پروژه برای بررسی ارسال شد.':'پیش‌نویس ذخیره شد. فایل‌های جدید تا تأیید مالک خصوصی می‌مانند.');
  form.hidden=true;resetProjectForm();await loadDashboard();
}
async function previewAsset(asset:Asset){
  const extension=String(asset.extension||'').replace(/^\./,'').toLowerCase();
  const mimeByExtension:Record<string,string>={
    jpg:'image/jpeg',
    jpeg:'image/jpeg',
    png:'image/png',
    webp:'image/webp',
    gif:'image/gif',
    mp4:'video/mp4',
    webm:'video/webm',
    mov:'video/quicktime'
  };

  const wrap=document.createElement('section');
  const heading=document.createElement('h2');
  heading.textContent=asset.original_name;
  const metadata=document.createElement('div');
  metadata.className='item-meta';
  metadata.textContent=`${extension.toUpperCase()} · ${Number(asset.byte_size).toLocaleString()} bytes · ${asset.content_type||'Unknown MIME'}`;
  const note=document.createElement('p');
  note.className='asset-preview-note';
  wrap.append(heading,metadata,note);
  showModal(wrap);

  if(asset.active_content){
    note.textContent='Preview is disabled for active or executable files.';
    return;
  }

  const expectedMime=mimeByExtension[extension];
  if(!expectedMime){
    note.textContent='Preview is disabled for this file type.';
    return;
  }

  if(!apiBase){
    note.textContent='API address is not configured.';
    return;
  }

  note.textContent='Loading preview...';

  try{
    const response=await fetch(
      `${apiBase}/api/admin/assets/${encodeURIComponent(asset.id)}/preview`,
      {
        method:'GET',
        credentials:'include',
        headers:{'X-CSRF-Token':csrfToken}
      }
    );

    if(!response.ok) throw new Error('Preview request failed.');

    const responseMime=(response.headers.get('Content-Type')||'')
      .split(';')[0].trim().toLowerCase();

    if(responseMime!==expectedMime){
      throw new Error('Received MIME type does not match the allowed file type.');
    }

    const blob=await response.blob();

    if(blob.type && blob.type.split(';')[0].trim().toLowerCase()!==expectedMime){
      throw new Error('Invalid received file type.');
    }

    if(!$('#modalContent').contains(wrap)) return;

    const url=URL.createObjectURL(blob);
    activeAssetPreviewUrl=url;

    if(expectedMime.startsWith('image/')){
      const media=document.createElement('img');
      media.className='asset-preview-media';
      media.alt=asset.original_name;
      media.loading='lazy';
      media.src=url;
      wrap.append(media);
    }else{
      const media=document.createElement('video');
      media.className='asset-preview-media';
      media.controls=true;
      media.preload='metadata';
      media.playsInline=true;
      media.src=url;
      wrap.append(media);
    }

    note.textContent='';
  }catch{
    if($('#modalContent').contains(wrap)){
      note.textContent='Unable to load or display this preview.';
    }
  }
}
async function loadAssets(){
  const data=await api('/api/admin/assets');assets=data.assets||[];
  const list=$<HTMLDivElement>('#assetList');list.replaceChildren();
  if(!assets.length){emptyList(list,'فایلی برای نمایش وجود ندارد.');updateStats();return;}
  for(const asset of assets){
    const card=document.createElement('article');card.className='item-card';
    const main=document.createElement('div');main.className='item-main';
    const title=document.createElement('strong');title.textContent=asset.original_name;main.append(title);
    const meta=document.createElement('div');meta.className='item-meta';meta.textContent=`${asset.extension.toUpperCase()} · ${Number(asset.byte_size).toLocaleString()} bytes · uploader: ${asset.uploader_name||'legacy'}`;main.append(meta);
    const scan=document.createElement('div');scan.className='item-meta';scan.textContent=`اعتبارسنجی: ${asset.validation_status} · اسکن: ${asset.scan_status} · انتشار: ${asset.publication_status} · وضعیت حذف: ${asset.deletion_status==='deleting'?'در انتظار تکمیل حذف':'فعال'}${asset.active_content?' · فایل فعال/اجرایی (فقط دانلود)':''}`;scan.textContent+=asset.storage_provider==='legacy'?' · Legacy؛ فایل فیزیکی در Pages باقی می‌ماند':' · ImageKit';main.append(scan);
    main.append(statusBadge(asset.publication_status));card.append(main);
    const actions=document.createElement('div');actions.className='item-actions';
    actions.append(actionButton('\u067e\u06cc\u0634\u200c\u0646\u0645\u0627\u06cc\u0634',()=>previewAsset(asset)));
    if(currentUser.role==='owner' && asset.publication_status==='pending_review') actions.append(actionButton('تأیید دستی',()=>approveAsset(asset.id),'primary'));
    if(currentUser.role==='owner') actions.append(actionButton(asset.storage_provider==='legacy'?(asset.deletion_status==='deleting'?'تکمیل حذف از کتابخانه':'حذف از کتابخانه'):(asset.deletion_status==='deleting'?'تلاش مجدد برای حذف':'حذف فایل'),()=>deleteAsset(asset.id),'danger'));
    card.append(actions);list.append(card);
  }
  updateStats();
}
async function approveAsset(id:string){
  const note='Owner reviewed the file manually. No malware scanner is configured; this is not a virus-free certification.';
  if(!confirm('فایل را پس از بررسی دستی تأیید می‌کنید؟ توجه: هیچ اسکن بدافزاری انجام نشده و تأیید به معنی تضمین پاک‌بودن فایل نیست.'))return;
  try{await api(`/api/admin/assets/${encodeURIComponent(id)}/approve`,{method:'POST',body:JSON.stringify({reviewNote:note})});toast('فایل تأیید شد؛ هنوز باید پروژه منتشر شود.');await loadAssets();}
  catch(e){toast((e as Error).message,true);}
}
async function deleteAsset(id:string){
  const asset=assets.find(item=>item.id===id);
  const retry=asset?.deletion_status==='deleting';
  const message=retry
    ? (asset?.storage_provider==='legacy'
      ? 'حذف از کتابخانه قبلاً شروع شده است. با ادامه، رکورد دیتابیس حذف می‌شود؛ فایل فیزیکی در Pages باقی می‌ماند. ادامه می‌دهید؟'
      : 'حذف این فایل قبلاً شروع شده اما کامل نشده است. برای تکمیل حذف دوباره تلاش می‌کنید؟')
    : (asset?.storage_provider==='legacy'
      ? 'این فایل فقط از کتابخانه و نمایش پروژه‌ها حذف می‌شود؛ فایل فیزیکی آن در Pages باقی می‌ماند. فایل‌های متصل به پروژه قابل حذف نیستند. ادامه می‌دهید؟'
      : 'این فایل حذف شود؟ فایل‌های متصل به پروژه قابل حذف نیستند.');
  if(!confirm(message))return;
  try{
    await api(`/api/admin/assets/${encodeURIComponent(id)}`,{method:'DELETE'});
    toast(asset?.storage_provider==='legacy'?'فایل از کتابخانه حذف شد؛ نسخه فیزیکی در Pages باقی مانده است.':'فایل حذف شد.');
    await loadAssets();
  }catch(e){
    toast((e as Error).message,true);
    try{await loadAssets();}catch{}
  }
}
async function loadUsers(){
  const data=await api('/api/admin/users');users=data.users||[];
  const list=$<HTMLDivElement>('#teamList');list.replaceChildren();
  for(const user of users){
    const card=document.createElement('article');card.className='item-card';
    const main=document.createElement('div');main.className='item-main';
    const title=document.createElement('strong');title.textContent=`${user.full_name_fa} / ${user.full_name_en}`;main.append(title);
    const meta=document.createElement('div');meta.className='item-meta';meta.textContent=`${user.role} · username: ${user.username||'تعیین‌نشده'} · sessions: ${user.active_session_count} · recovery codes: ${user.unused_recovery_codes}`;main.append(meta);main.append(statusBadge(user.status));card.append(main);
    const actions=document.createElement('div');actions.className='item-actions';
    actions.append(actionButton(user.username?'صدور مجدد Authenticator':'تعیین نام کاربری و دعوت',()=>inviteUser(user),'secondary'));
    actions.append(actionButton('لغو نشست‌ها',()=>userAction(user.id,'revoke-sessions')));
    if(user.id!=='team-owner'){
      if(user.status==='suspended') actions.append(actionButton('فعال‌سازی مجدد',()=>userAction(user.id,'reactivate'),'primary'));
      else actions.append(actionButton('تعلیق حساب',()=>userAction(user.id,'suspend'),'danger'));
    }
    card.append(actions);list.append(card);
  }
}
async function inviteUser(user:TeamUser){
  const username=prompt(`نام کاربری جدید برای ${user.full_name_en} را تعیین کنید. از حدس‌زدن نام کاربری خودداری کنید.` ,user.username||'');
  if(!username)return;
  try{const data=await api(`/api/admin/users/${encodeURIComponent(user.id)}/enroll`,{method:'POST',body:JSON.stringify({username})});await displayEnrollment(data.enrollment,`دعوت امن برای ${user.full_name_en}`);await loadUsers();}
  catch(e){toast((e as Error).message,true);}
}
async function userAction(id:string,action:string){
  if(action==='suspend'&&!confirm('این حساب تعلیق و تمام نشست‌ها و کدهای بازیابی آن باطل شوند؟'))return;
  try{await api(`/api/admin/users/${encodeURIComponent(id)}/${action}`,{method:'POST',body:'{}'});toast('عملیات حساب انجام شد.');await loadUsers();}
  catch(e){toast((e as Error).message,true);}
}
async function loadEvents(){
  const data=await api('/api/admin/events?limit=100');const list=$<HTMLDivElement>('#eventList');list.replaceChildren();
  if(!data.events?.length){emptyList(list,'رویداد ثبت‌شده‌ای وجود ندارد.');return;}
  for(const event of data.events){
    const card=document.createElement('article');card.className='item-card';
    const main=document.createElement('div');main.className='item-main';
    const title=document.createElement('strong');title.textContent=event.event_type;main.append(title);
    const meta=document.createElement('div');meta.className='item-meta';
    let details='';try{details=JSON.stringify(JSON.parse(event.details_json||'{}'));}catch{}
    meta.textContent=`${event.actor_name||'System'} · ${event.target_type||''} ${event.target_id||''} · ${new Date(event.created_at*1000).toLocaleString()} · ${details}`;main.append(meta);card.append(main);list.append(card);
  }
}
async function loadSettings(){
  const data=await api('/api/admin/settings');
  const settings=Object.fromEntries((data.settings||[]).map((s:any)=>[s.setting_key,s.setting_value]));
  const form=$<HTMLFormElement>('#settingsForm');
  (form.elements.namedItem('maxUploadBytes') as HTMLInputElement).value=settings.max_upload_bytes||'24999999';
  (form.elements.namedItem('allowContributorReordering') as HTMLInputElement).checked=settings.allow_contributor_reordering==='1';
  const list=$<HTMLDivElement>('#filePolicyList');list.replaceChildren();
  (data.fileTypes||[]).forEach((policy:any)=>{
    const card=document.createElement('label');card.className='item-card';
    const text=document.createElement('span');text.textContent=`.${policy.extension} · ${policy.category} · ${policy.mime_type}`;card.append(text);
    const input=document.createElement('input');input.type='checkbox';input.checked=!!policy.enabled;input.dataset.extension=policy.extension;card.append(input);
    list.append(card);
  });
}
function showSection(name:string){
  document.querySelectorAll<HTMLElement>('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==name);
  document.querySelectorAll<HTMLElement>('[data-section]').forEach(button=>button.classList.toggle('active',button.dataset.section===name));
}

$('#loginForm').addEventListener('submit',async(e)=>{
  e.preventDefault();if(busy)return;busy=true;
  const form=e.currentTarget as HTMLFormElement;const button=form.querySelector('button[type=submit]') as HTMLButtonElement;setBusy(button,true,'در حال بررسی...');
  try{const values=Object.fromEntries(new FormData(form).entries());const turnstileToken=await getTurnstileToken('admin_login');const data=await api('/api/auth/login',{method:'POST',body:JSON.stringify({...values,turnstileToken})},false);currentUser=data.user;csrfToken=data.csrfToken;currentSessionType='standard';showDashboard();toast('ورود موفق بود.');}
  catch(err){toast((err as Error).message,true);}finally{busy=false;setBusy(button,false,'ورود امن');}
});
$('#recoverForm').addEventListener('submit',async(e)=>{
  e.preventDefault();const form=e.currentTarget as HTMLFormElement;
  try{const values=Object.fromEntries(new FormData(form).entries());const turnstileToken=await getTurnstileToken('account_recovery');const data=await api('/api/auth/recovery',{method:'POST',body:JSON.stringify({...values,turnstileToken})},false);csrfToken=data.csrfToken;currentSessionType='recovery';showRecoveryWorkspace();toast('کد بازیابی پذیرفته شد.');}
  catch(err){toast((err as Error).message,true);}
});
$('#enrollForm').addEventListener('submit',async(e)=>{
  e.preventDefault();const form=e.currentTarget as HTMLFormElement;
  try{const data=await api('/api/auth/enroll/complete',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(form).entries()))},false);currentUser=data.user;csrfToken=data.csrfToken;currentSessionType='standard';displayRecoveryCodes(data.recoveryCodes);}
  catch(err){toast((err as Error).message,true);}
});
$('#bootstrapForm').addEventListener('submit',async(e)=>{
  e.preventDefault();const form=e.currentTarget as HTMLFormElement;const data=Object.fromEntries(new FormData(form).entries());
  try{const result=await api('/api/auth/bootstrap-owner',{method:'POST',headers:{'X-Bootstrap-Token':String(data.bootstrapToken)},body:JSON.stringify({username:data.username})},false);form.reset();await displayEnrollment(result.enrollment,'ثبت اولیه حساب مالک');}
  catch(err){toast((err as Error).message,true);}
});
document.querySelectorAll<HTMLElement>('[data-auth-tab]').forEach(button=>button.addEventListener('click',()=>switchAuthTab(button.dataset.authTab||'login')));
document.querySelectorAll<HTMLElement>('[data-section]').forEach(button=>button.addEventListener('click',()=>showSection(button.dataset.section||'overview')));
$('#logoutBtn').addEventListener('click',async()=>{try{await api('/api/auth/logout',{method:'POST',body:'{}'});}catch{}currentUser=null;csrfToken='';hideModal();showAuth();toast('از حساب خارج شدید.');});
$('#newProjectBtn').addEventListener('click',()=>{resetProjectForm();$('#projectForm').hidden=false;$('#projectForm').scrollIntoView({behavior:'smooth',block:'start'});});
$('#addGalleryRowBtn').addEventListener('click',addGalleryUploadRow);
$('#cancelProjectBtn').addEventListener('click',()=>{$('#projectForm').hidden=true;resetProjectForm();});
$('#projectForm').addEventListener('submit',async(e)=>{e.preventDefault();if(busy)return;busy=true;try{await readProjectForm(false);}catch(err){toast((err as Error).message,true);}finally{busy=false;}});
$('#submitProjectBtn').addEventListener('click',async()=>{if(busy)return;busy=true;try{await readProjectForm(true);}catch(err){toast((err as Error).message,true);}finally{busy=false;}});
$('#refreshAssetsBtn').addEventListener('click',()=>loadAssets().catch(e=>toast((e as Error).message,true)));
$('#refreshUsersBtn').addEventListener('click',()=>loadUsers().catch(e=>toast((e as Error).message,true)));
$('#refreshEventsBtn').addEventListener('click',()=>loadEvents().catch(e=>toast((e as Error).message,true)));
$('#settingsForm').addEventListener('submit',async(e)=>{
  e.preventDefault();const form=e.currentTarget as HTMLFormElement;
  const maxUploadBytes=Number((form.elements.namedItem('maxUploadBytes') as HTMLInputElement).value);
  const allowContributorReordering=(form.elements.namedItem('allowContributorReordering') as HTMLInputElement).checked;
  const fileTypes=Array.from($('#filePolicyList').querySelectorAll<HTMLInputElement>('input[data-extension]')).map(input=>({extension:input.dataset.extension,enabled:input.checked}));
  try{await api('/api/admin/settings',{method:'PATCH',body:JSON.stringify({maxUploadBytes,allowContributorReordering,fileTypes})});toast('تنظیمات ذخیره شد.');await loadSettings();}
  catch(err){toast((err as Error).message,true);}
});
$('#modalClose').addEventListener('click',hideModal);
$('#modal').addEventListener('click',(e)=>{if(e.target===$('#modal'))hideModal();});

if(apiBase && !apiBase.includes('REPLACE-WITH-WORKER')) initializeSession();
else showAuth();
