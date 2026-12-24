"use strict";
const Demo = (() => {
 const key='export-example:v1:'+location.pathname.replace(/[^/]+$/,'');
 const roles=['Экспортёр','Оператор','Комиссия','Представитель','Администратор','Редактор','Модератор'];
 const now=(days=0)=>new Date(Date.now()+86400000*days).toISOString();
 const day=(d=0)=>now(d).slice(0,10);
 const split=s=>String(s||'').split(',').map(k=>k.trim()).filter(Boolean);
 const idFor=arr=>Math.max(0,...arr.map(r=>+r.id))+1;
 const row=(list,id)=>list.find(x=>x.id==id);
 const need=(ok,msg='Эта операция недоступна в выбранной роли или на текущем этапе.')=>{if(!ok)throw Error(msg)};
 const roleId=i=>String(i+1);
 const score=p=>Math.round(['name','bin','region','capacity','product','hs','country','experience','site','oked'].filter(k=>!!p[k]).length*10);
 function shape(id,kind,profile,data){
  return {id,kind,profile:{...profile},data,owner:'1',version:1,at:now(),manager:'',reg:'',submitted:'',due:'',status:0,docs:[],history:[],monitor:{},amount:0,formula:'',checks:[]};
 }
 function log(a,user,msg,hidden=false){
  a.history.push({actor:user.name,time:now(),status:a.status,msg,private:hidden})
 }
 function file(db,category,author,body){
  const id=db.sequence++;
  return {id,name:'Demo-'+id+'.docx',by:author.id,author:author.name,topic:category,time:now(),category,review:'Ожидает проверки',active:true,note:'',body};
 }
 function initial(){
  const profile={name:'Учебная компания № 1',bin:'DEMO-001',region:'Север',size:'Средний бизнес',state:'Действует',oked:'1061',debt:'0',product:'Мука пшеничная',hs:'1101001500',country:'Китай',capacity:'450',experience:'4'};
  const users=roles.map((role,i)=>({role,id:roleId(i),name:'Демо '+String(i+1).padStart(2,'0'),profile:i?{}:profile,email:'demo'+(i+1)+'@example.invalid',enabled:true,seen:'',published:i===0}));
  users.push({id:'8',role:roles[0],name:'Демо 08',profile:{name:'Учебная компания № 2',bin:'DEMO-002',region:'Восток',product:'Масло подсолнечное',hs:'1512119109',country:'ОАЭ',capacity:'90'},email:'demo8@example.invalid',enabled:true,published:true});
  const config={costs:'Транспортировка,Сертификация,Участие в выставке',rates:'35,25,20',levels:'70,85,100',cap:'15000000',days:'14',fix:'7',period:'365',notice:'48',fields:'',categories:'Акт,Статус экспортёра,Анкета,Договор,Накладная,Иное',required:'Акт,Статус экспортёра',template:'Учебное заключение',accelerators:'Первая поставка,Выход на новый рынок'};
  const events=[['День закупщика','Шанхай','Китай'],['Встреча с дистрибьюторами','Ташкент','Узбекистан'],['Экспортная сессия','Дубай','ОАЭ']].map(([title,city,country],i)=>({id:i+1,title,city,country,date:day(9+i*16),body:'Учебная встреча с импортёрами. Подготовьте краткое описание товара и условия поставки.',published:true,at:now(-6),author:'Демо 06'}));
  const posts=[['Проверка предложения','Сопоставьте цены на одинаковых условиях поставки. Уточните, кто страхует груз и оплачивает пошлину.'],['Подготовка к переговорам','Укажите объём, сроки отгрузки и минимальную партию. Для теста используйте вымышленные данные.']].map(([title,body],i)=>({id:i+1,title,body,published:true,at:now(-2),author:'Демо 06'}));
  const db={uid:'1',users,config,apps:[],events,posts,notices:[],reviews:[],knowledge:[],deals:[],archive:[],audit:[],sequence:1001};
  db.knowledge.push(file(db,'Логистика',users[1],'Уточните стоимость доставки, страховку, дату погрузки и условия оплаты.'));
  const deal={product:profile.product,partner:'Демо-покупатель 01',country:'Китай',route:'Костанай — Шанхай',carrier:'Перевозчик А',tracking:'TEST-01',status:'В пути',price:'156600',currency:'USD',payment:'Ожидается'};
  db.deals.push({id:1,data:deal,history:[{author:users[0].name,time:now(-1),data:deal}]});
  for(const [i,[kind,status]] of [[0,7],[1,5],[2,3],[0,1]].entries()){
   const data={product:profile.product,hs:profile.hs,country:profile.country,type:'Производитель',...(kind?{program:kind===1?'Первая поставка':events[0].title,goal:'Найти покупателей',contact:'demo@example.invalid',volume:'450',experience:'4'}:{act:'TEST-'+(i+1),date:day(-15+i),period:'Учебный период',cost:'Транспортировка',level:'3',sum:i?'1800000':'6000000'})};
   const a=shape(101+i,kind,profile,data);
   Object.assign(a,{at:now(-2),submitted:now(-6),reg:'EX-'+a.id,due:now(i+3),manager:status===1?'':'2',status});
   for(const k of kind?['Анкета']:split(config.required)){
    const doc=file(db,k,users[0],'Демонстрационное приложение к заявке '+a.reg);
    if([7,5].includes(status))doc.review='Принят';
    a.docs.push(doc)
   }
   if([7,5].includes(status))Object.assign(a,{agreement:'DEMO-'+a.id,summary:'Учебная проверка завершена',terms:'Согласованы условия учебной поставки.'});
   if(status===7)Object.assign(a,{agreed:now(-4),due:now(90),monitor:{target:'500',base:'300',year1:'420',indicator:'Объём поставок, т'}});
   calculate(db,a);
   if(status===7)monitor(a);
   let msg=['Мониторинг поставки','Одобрена','На доработке · Уточните цель участия и приложите новую анкету.','Заявка подана'][i];
   log(a,users[status===1?0:1],msg);
   db.apps.push(a);db.notices.push({time:now(-1),msg:a.reg+' · '+msg,id:a.id});
  }
  return db
 }
 function calculate(db,a){
  const c=db.config,d=a.data,p=a.profile,checks=[];
  if(!p.name||!p.bin)checks.push('Заполните наименование и учебный идентификатор компании.');
  if(!d.product||!d.hs||!d.country)checks.push('Нужны товар, код и страна.');
  if(!a.kind){
   if(!d.act||!d.date||!d.period||!(+d.sum>0)||+d.sum>1e12)checks.push('Укажите номер и дату акта, период и положительные затраты до 1 трлн ₸.');
   if(d.date>day())checks.push('Дата акта находится в будущем.');
   if([...db.apps,...db.archive].some(v=>v.id!==a.id&&!v.kind&&v.profile.bin===p.bin&&v.data.act&&v.data.act===d.act&&v.data.date===d.date&&![0,9,10,11].includes(v.status)))checks.push('Такой акт уже есть в реестре.');
   const ix=split(c.costs).indexOf(d.cost),rate=+split(c.rates)[ix]||0,factor=+split(c.levels)[+d.level-1]||0;
   if(ix===-1||!d.level)checks.push('Выберите вид затрат и передел.');
   const used=[...db.apps,...db.archive].filter(v=>v.id!==a.id&&v.profile.bin===p.bin&&[5,6,7,8,12].includes(v.status)&&v.data.date?.slice(0,4)===d.date?.slice(0,4)).reduce((n,v)=>n+v.amount,0);
   a.amount=Math.max(0,Math.min(Math.max(0,+c.cap-used),Math.round((+d.sum||0)*rate*factor/10000)));
   a.formula='Пример · затраты × '+rate+'% × '+factor+'%. Лимит с учётом одобрений '+Math.max(0,+c.cap-used).toLocaleString('ru')+' ₸';
   if(+d.sum>0&&!a.amount)checks.push('Сумма по учебным ставкам и лимиту равна нулю.');
  }else if(!d.program||!d.goal||!d.contact)checks.push('Укажите программу, учебный контакт и цель участия.');
  for(const k of split(c.fields))if(k.endsWith('*')&&!d['extra'+k])checks.push('Заполните поле '+k);
  for(const k of a.kind?['Анкета']:split(c.required))if(!a.docs.some(f=>f.active&&f.category===k&&f.by===a.owner))checks.push('Приложите образец «'+k+'».');
  a.checks=checks;
 }
 function monitor(a){
  const m=a.monitor, fact=+m.year2||+m.year1||0;
  if(!(Number(m.target)>0)){delete a.result;return}
  const ratio=Math.min(1,fact/+m.target),due=Math.round(a.amount*(1-ratio)),penalty=Math.round(due*(+m.rate||0)/100*(+m.late||0)/365);
  a.result={'Исполнение, %':Math.round(100*ratio),'Возврат':due,'Неустойка':penalty,'Долг':Math.max(0,due+penalty-(+m.paid||0))};
 }
 let memory=null;
 const load=()=>{let raw;try{raw=sessionStorage.getItem(key)}catch{}return raw?JSON.parse(raw):memory?structuredClone(memory):initial()};
 function save(db){
   const value=JSON.stringify(db);
   need(value.length<1800000,'Достигнут объём демо. Сбросьте примеры через меню профиля.');
   try{sessionStorage.setItem(key,value)}catch(e){if(e.name==='QuotaExceededError')throw Error('Хранилище вкладки заполнено. Сбросьте демо.')}
   memory=db
 }
 const snapshot=(db,u)=>{
  if(!u)return {demo:true};
  const r=roles.indexOf(u.role),staff=r>=1&&r<=4;
  const apps=db.apps.filter(v=>r===0?v.owner===u.id:staff&&v.status!==0);
  for(const a of apps)if(!staff)a.history=a.history.filter(v=>!v.private);
  return {...db,demo:true,roles,apps,me:{...u,score:score(u.profile)},gateway:false,seen:u.seen,posts:db.posts.filter(v=>v.published||r>=4),events:db.events.filter(v=>v.published||r>=4),companies:db.users.filter(v=>v.enabled&&v.published&&v.role===roles[0]).map(v=>v.profile),crm:db.users.filter(v=>v.role===roles[0]).map(v=>({...v,score:score(v.profile)})),notices:r?db.notices.filter(v=>apps.some(a=>a.id===v.id)):db.notices};
 };
 async function request(x){
  let db=load(),u=row(db.users,db.uid);
  if(!x)return snapshot(structuredClone(db),u);
  let {op,id,data={},msg=''}=x;
  const r=u?roles.indexOf(u.role):-1,admin=r===4;
  let result={};
  if(op==='reset'){db=initial()}
  else if(op==='demo'){need(+id>=1&&+id<=7);db.uid=String(id)}
  else if(op==='logout'){db.uid=''}
  else{
    need(u);
    if(op==='seen')u.seen=now();
    else if(op==='profile'){need(r===0);need(data.name&&data.bin,'Заполните имя компании и учебный идентификатор.');u.profile=data}
    else if(op==='publishCompany'){need(admin);row(db.users,id).published=x.publish}
    else if(op==='user'){need(admin&&+id>7);Object.assign(row(db.users,id),{role:data.role,enabled:data.enabled==='Да'})}
    else if(op==='config'){
      need(admin);
      const costs=split(data.costs),rates=split(data.rates),levels=split(data.levels);
      need(costs.length&&rates.length===costs.length&&levels.length===3&&[...rates,...levels].every(v=>+v>=0&&+v<=100),'Сверьте ставки с видами затрат и укажите три коэффициента от 0 до 100%.');
      need(['days','fix','period','notice','cap'].every(k=>Number.isInteger(+data[k])&&+data[k]>0&&+data[k]<=(k==='cap'?1e12:10000)),'Укажите положительные целые сроки и лимит.');
      need(split(data.accelerators).length&&split(data.required).length&&split(data.required).every(k=>split(data.categories).includes(k)),'Проверьте программы и категории обязательных документов.');
      db.config=data
    }else if(op==='archive'){
      need(admin);
      const n=db.archive.length+1;
      db.archive.push({id:'old'+n,reg:'DEMO-A'+n,status:8,profile:{...db.users[0].profile},data:{act:'DEMO-A'+n,date:day()},amount:100000});
    }else if(op==='expert'){need(r>0&&r<=4);db.reviews.push({author:u.name,time:now(),data})}
    else if(op==='knowledge'){need(r===1||admin);db.knowledge.push(file(db,x.topic,u,'Учебная заметка по теме «'+x.topic+'». Используйте только вымышленные данные.'))}
    else if(op==='deal'){
      need([0,1].includes(r)&&data.product,'Заполните название товара.');
      let v=row(db.deals,id);
      if(!v){v={id:idFor(db.deals),history:[]};db.deals.push(v)}
      v.data=data;v.history.push({author:u.name,time:now(),data})
    }else if(op==='events'||op==='posts'){
      need(r>=4);
      const list=db[op];let v=row(list,id);
      if(x.action==='delete'){need(v&&!v.published);list.splice(list.indexOf(v),1)}
      else if(x.action==='publish'){need(v&&r!==5);v.published=!v.published}
      else{
       need(data.title,'Укажите название.');
       if(!v){v={id:idFor(list)};list.push(v)}
       Object.assign(v,data,{at:now(),author:u.name,published:false});
      }
    }else if(op==='new'){
      need(r===0,'Переключитесь на роль экспортёра.');
      const a=shape(idFor(db.apps),x.kind,u.profile,data);
      log(a,u,'Создан черновик');calculate(db,a);db.apps.push(a);result.id=a.id
    }else{
      const a=row(db.apps,id),c=db.config;
      need(a&&a.version===x.version,'Обновите карточку заявки.');
      let s=a.status,owner=r===0&&a.owner===u.id,manager=r===1&&a.manager===u.id,editing=owner&&[0,3].includes(s),mon=[7,12].includes(s);
      const next=(status,note='')=>{
       a.status=status;a.at=now();
       a.due=[8,9,10,11].includes(status)?'':now(+(status===3?c.fix:status===7?c.period:c.days));
       const text=T[status]+(note?' · '+note:'');
       log(a,u,text);db.notices.push({id:a.id,time:now(),msg:a.reg+' · '+text})
      };
      switch(op){
       case 'save':
         need(editing);a.data=data;a.profile={...u.profile};
         a.docs.filter(f=>f.active).forEach(f=>{f.review='Ожидает проверки';f.note=''});
         calculate(db,a);log(a,u,'Данные сохранены');break;
       case 'upload':{
         need(editing||mon&&(owner||manager)||manager&&s===2);
         a.docs.filter(f=>f.category===x.category&&f.by===u.id).forEach(f=>f.active=false);
         a.docs.push(file(db,x.category,u,'Учебный образец. Заявка '+a.id+'. Категория «'+x.category+'».'));
         if(editing)calculate(db,a);log(a,u,'Добавлен образец · '+x.category);break
       }
       case 'review':{
        need(manager&&(s===2||mon));const f=row(a.docs,x.file);need(f?.active);f.review=x.decision;f.note=msg;log(a,u,f.category+' · '+x.decision+' '+msg);break
       }
       case 'comment':need(msg.trim()&&(owner||manager||[2,3].includes(r)));log(a,u,msg,!!x.private&&!owner);break;
       case 'submit':
        need(editing);a.profile={...u.profile};calculate(db,a);need(!a.checks.length,a.checks.join(' '));a.reg='EX-'+a.id;a.submitted=now();next(1);break;
       case 'assign':
        need((r===1||admin)&&[1,2,3,7,12].includes(s)&&row(db.users,x.manager)?.role===roles[1]);a.manager=x.manager;
        if(s===1)next(2,'Исполнитель назначен');else log(a,u,'Назначен исполнитель');break;
       case 'withdraw':need(owner&&[1,2,3].includes(s));next(10,msg);break;
       case 'return':need((manager&&s===2||r===2&&s===4)&&msg.trim());next(3,msg);break;
       case 'recommend':
        need(manager&&s===2&&msg.trim());need(a.docs.filter(f=>f.active&&f.by===a.owner).every(f=>f.review==='Принят'),'Проверьте все приложенные образцы.');
        a.summary=c.template+' · '+msg;next(4,msg);break;
       case 'approve':need(r===2&&s===4);a.agreement='DEMO-'+a.id;a.terms=msg||'Учебные условия';next(5,a.terms);break;
       case 'reject':need(r===2&&s===4&&msg.trim());next(9,msg);break;
       case 'sign':need(owner&&s===5);next(6,a.agreement);break;
       case 'confirm':need(r===3&&s===6);a.agreed=now();next(a.kind?8:7,a.agreement);break;
       case 'monitor':need(mon&&(owner||manager));Object.assign(a.monitor,data);monitor(a);log(a,u,'Обновлены показатели');break;
       case 'recover':need(mon&&manager&&a.result?.['Долг']>0,'Для взыскания нужен расчёт с задолженностью.');a.monitor.notice='DEMO-R'+id;next(12,msg);break;
       case 'finish':need(mon&&manager&&a.result&&(!a.result['Долг']||msg.trim()),'Проверьте показатели и укажите причину закрытия при задолженности.');next(8,msg);break;
       default:throw Error('Неизвестное действие.');
      }
      a.version++;result.id=a.id
    }
  }
  db.audit.unshift([day(),u?.id||'—',op,'Демо']);db.audit=db.audit.slice(0,100);save(db);return result
 }
 return {request}
})();
