"use strict";
async function demoReport(path){
 const save=(blob,name)=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 };
 const [file,params]=path.split('?'),ext=file.split('.').pop();
 const xml=v=>h(String(v??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,''));
 const columns=a=>{
   const p=a.profile,m=a.monitor,d=a.data;
   return [recordRef(a),P[a.kind],T[a.status],dt(a.submitted),manager(a),p.name,p.bin,p.region,d.product,d.hs,p.size,d.level,d.cost,a.amount,a.agreement,dt(a.agreed),m.order,m.target,m.base,m.year1,m.year2,...['Исполнение, %','Возврат','Неустойка','Долг'].map(k=>a.result?.[k]),m.collection,m.court]
 };
 let rows=[],title='Учебная карточка',name=file;
 if(file.startsWith('file/')){
   const f=by([...S.knowledge,...A.flatMap(a=>a.docs)],file.slice(5));
   if(!f)throw Error('Образец недоступен');
   name=f.name;title='Учебный образец';rows=[['Категория',f.category],['Создан',dt(f.time,true)],['Автор',f.author],['Описание',f.body]]
 }else if(file==='archive.xlsx'){
   rows=[['Номер','Компания','ID','Номер акта','Дата','Сумма'],...S.archive.map(a=>[a.reg,a.profile.name,a.profile.bin,a.data.act,a.data.date,a.amount])];
 }else if(file==='registry.xlsx'){
   const q=new URLSearchParams(params),ids=q.get('ids').split(',');
   const all=[...document.querySelectorAll('#cols input')],cols=all.map((v,i)=>v.checked?i:-1).filter(i=>i>=0);
   rows=[cols.map(i=>all[i].value),...A.filter(a=>ids.includes(String(a.id))).map(a=>{const cells=columns(a);return cols.map(i=>cells[i])})];
 }else if(file==='blank.docx'){
   title='Учебная анкета';rows=['Компания','Товар','Страна','Код товара','Цель участия','Опыт','Годовой объём'].map(v=>[v,'________________'])
 }else{
   const a=by(A,file.split('.')[0].split('-').pop());
   if(!a)throw Error('Выберите доступную заявку');
   const kind=file.split('-')[0];
   title=({summary:'Учебное резюме',agreement:'Учебное соглашение',recovery:'Учебное уведомление'}[kind]||'Карточка заявки')+' '+recordRef(a);
   const d=a.data;
   rows=[['Услуга',P[a.kind]],['Статус',T[a.status]],['Компания',a.profile.name],['ID',a.profile.bin],['Товар',d.product],['ТН ВЭД',d.hs],['Страна',d.country],['Программа',d.program],['Цель участия',d.goal],['Затраты',d.cost],['Акт',d.act],['Дата',d.date],['Сумма затрат',d.sum],['Расчёт',a.formula],['Возмещение',!a.kind?money(a.amount):''],['Резюме',a.summary],['Соглашение',a.agreement],['Условия',a.terms],['Уведомление',a.monitor.notice],...Object.entries(a.result||{}),...a.docs.filter(f=>f.active).map(f=>[f.category,f.review])].filter(v=>v[1]!==undefined&&v[1]!=='');
 }
 const format=file.startsWith('file/')?'docx':ext;
 if(format==='pdf')return save(await reportPdf(title,rows),name);
 const sheet=format==='xlsx',z=new JSZip(),base='http://schemas.openxmlformats.org/',rel=base+'officeDocument/2006/relationships',ns=base+'spreadsheetml/2006/main',part=sheet?'xl/workbook.xml':'word/document.xml';
 const add=(p,v)=>z.file(p,'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+v);
 const mime='application/vnd.openxmlformats-officedocument.'+(sheet?'spreadsheetml.sheet':'wordprocessingml.document');
 const relation=(type,target)=>'<Relationships xmlns="'+base+'package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+target+'"/></Relationships>';
 add('_rels/.rels',relation('officeDocument',part));
 add('[Content_Types].xml','<Types xmlns="'+base+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/'+part+'" ContentType="'+mime+'.main+xml"/>'+(sheet?'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>':'')+'</Types>');
 if(sheet){
  add(part,'<workbook xmlns="'+ns+'" xmlns:r="'+rel+'"><sheets><sheet name="Демо" sheetId="1" r:id="rId1"/></sheets></workbook>');
  add('xl/_rels/workbook.xml.rels',relation('worksheet','worksheets/sheet1.xml'));
  if(!['archive.xlsx','registry.xlsx'].includes(file))rows.unshift([title,'Учебные данные']);
  add('xl/worksheets/sheet1.xml','<worksheet xmlns="'+ns+'"><cols><col min="1" max="28" width="28" customWidth="1"/></cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,k)=>{
    const pos=(k>=26?'A':'')+String.fromCharCode(65+k%26)+(i+1);
    return '<c r="'+pos+'" '+(Number.isFinite(v)?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+xml(v)+'</t></is>')+'</c>';
  }).join('')+'</row>').join('')+'</sheetData></worksheet>');
 }else{
  const para=(str,bold,size)=>'<w:p><w:r><w:rPr>'+(bold?'<w:b/>':'')+'<w:color w:val="163D60"/><w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+xml(str)+'</w:t></w:r></w:p>';
  add(part,'<w:document xmlns:w="'+base+'wordprocessingml/2006/main"><w:body>'+para(title,true,36)+para('Демонстрационный документ без юридической силы',false,22)+rows.map(r=>para(r.join('   /   '),false,24)).join('')+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>');
 }
 save(await z.generateAsync({type:'blob',mimeType:mime,compression:'DEFLATE'}),name)
}
async function reportPdf(title,rows){
 const c=document.createElement('canvas');c.width=1240;c.height=1754;
 const ctx=c.getContext('2d'),pages=[];let y;
 function start(){
   ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#0c253d';ctx.fillRect(0,0,c.width,195);
   ctx.fillStyle='#ffffff';ctx.font='bold 42px Arial';ctx.fillText(title,72,88,1090);ctx.font='25px Arial';ctx.fillText('Демонстрационный документ без юридической силы',72,145);
   ctx.fillStyle='#395974';ctx.fillText('Демо     /     '+(pages.length+1),72,1690);y=260
 }
 function end(){pages.push(Uint8Array.from(atob(c.toDataURL('image/jpeg',0.93).split(',')[1]),ch=>ch.charCodeAt(0)))}
 start();
 for(const [label,v] of rows){
   if(y>1580){end();start()}
   ctx.fillStyle='#455e74';ctx.font='bold 24px Arial';ctx.fillText(label,72,y,318);
   ctx.fillStyle='#132f4d';ctx.font='27px Arial';
   const lines=[];let line='';
   for(const word of String(v).split(/\s+/).flatMap(w=>w.match(/.{1,38}/gu)||[''])){
    if(line&&ctx.measureText(line+' '+word).width>715){lines.push(line);line=''}
    line+=(line?' ':'')+word
   }
   lines.push(line);
   for(const line of lines){
    if(y>1620){end();start();ctx.fillStyle='#132f4d';ctx.font='27px Arial'}
    ctx.fillText(line,420,y,730);y+=40;
   }
   ctx.fillStyle='#d6e1ec';ctx.fillRect(72,y-12,1095,2);y+=26;
 }
 end();
 const parts=[],offsets=[0],encoder=new TextEncoder();let bytes=0;
 const add=v=>{let b=typeof v==='string'?encoder.encode(v):v;parts.push(b);bytes+=b.length};
 const obj=(n,text,b)=>{offsets[n]=bytes;add(n+' 0 obj\n'+text);if(b){add('\nstream\n');add(b);add('\nendstream')}add('\nendobj\n')};
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>3+3*i+' 0 R').join(' ')+'] >>');
 pages.forEach((data,i)=>{
  const n=3+3*i,content=encoder.encode('q 595 0 0 842 0 0 cm /I Do Q');
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');
  obj(n+1,'<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Width 1240 /Height 1754 /Filter /DCTDecode /Length '+data.length+' >>',data);
  obj(n+2,'<< /Length '+content.length+' >>',content)
 });
 const xref=bytes;
 add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(pos=>String(pos).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})
}
