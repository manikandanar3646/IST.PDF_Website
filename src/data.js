const P='.pdf',IMG='.jpg,.jpeg';
export const categories={Organize:'Put pages in the right order, together or apart.',Convert:'Move between PDF, Office files, images and web pages.',Edit:'Add text, marks and numbers, or trim the page.',Optimize:'Smaller, searchable and ready to archive.',Security:'Lock, unlock, sign and remove private details.',Review:'See what changed between two versions.'};
const t=(id,name,category,desc,extra={})=>({id,name,category,desc,accept:P,min:1,max:1,...extra});
// Option names are placeholders: match them to the backend's form fields before integrating.
const pass=[{name:'password',label:'Password',type:'password'}];
export const tools=[
t('merge','Merge PDF','Organize','Join several PDFs into one, in your order.',{min:2,max:30}),
t('split','Split PDF','Organize','Extract pages or split into single pages.',{options:[{name:'mode',label:'Split method',choices:['Selected pages','Every page']},{name:'pages',label:'Pages, for example 1-3, 5'}]}),
t('rotate','Rotate PDF','Organize','Turn pages the right way up.',{options:[{name:'angle',label:'Rotation',choices:['90°','180°','270°']}]}),
t('organize','Organize PDF','Organize','Reorder or remove pages.',{workspace:true}),
t('pdf-word','PDF to Word','Convert','Get an editable Word document.'),
t('pdf-ppt','PDF to PowerPoint','Convert','Turn pages into slides.'),
t('pdf-excel','PDF to Excel','Convert','Move PDF content into a spreadsheet.'),
t('word-pdf','Word to PDF','Convert','Save a Word document as PDF.',{accept:'.doc,.docx'}),
t('ppt-pdf','PowerPoint to PDF','Convert','Save slides as PDF.',{accept:'.ppt,.pptx'}),
t('excel-pdf','Excel to PDF','Convert','Save a spreadsheet as PDF.',{accept:'.xls,.xlsx'}),
t('pdf-jpg','PDF to JPG','Convert','Export pages as images.'),
t('jpg-pdf','JPG to PDF','Convert','Build a PDF from images.',{accept:IMG,max:30}),
t('html-pdf','HTML to PDF','Convert','Turn a web page file into PDF.',{accept:'.html,.htm'}),
t('scan','Scan to PDF','Convert','Photograph pages and make a PDF.',{accept:'image/*',max:30}),
t('edit','Edit PDF','Edit','Add text and marks to a page.',{workspace:true}),
t('watermark','Watermark','Edit','Stamp text across your pages.',{options:[{name:'text',label:'Watermark text'}]}),
t('numbers','Page numbers','Edit','Number every page.',{options:[{name:'position',label:'Position',choices:['Bottom centre','Bottom right','Top right']}]}),
t('crop','Crop PDF','Edit','Trim the page margins.',{workspace:true}),
t('compress','Compress PDF','Optimize','Make a PDF smaller.'),
t('pdfa','PDF to PDF/A','Optimize','Prepare a file for archiving.'),
t('repair','Repair PDF','Optimize','Try to recover a damaged file.'),
t('ocr','OCR PDF','Optimize','Make scanned text searchable.'),
t('sign','Sign PDF','Security','Place your signature on a page.',{workspace:true}),
t('unlock','Unlock PDF','Security','Remove a password you know.',{options:pass}),
t('protect','Protect PDF','Security','Lock a PDF with a password.',{options:pass}),
t('redact','Redact PDF','Security','Remove private details for good.',{workspace:true}),
t('compare','Compare PDF','Review','See what changed between two versions.',{min:2,max:2})];
export const faqs=[['Do I have to sign up?','No. Open a tool, add the file and download the result.'],['Is it really free?','Yes, every tool is free. The administrator can set a daily limit for a tool.'],['How long do you keep my file?','Until the download is finished, or until the scheduled clean-up removes it. Signature and scan links stay for up to 24 hours.'],['Will the Word file look the same?','Usually close. Unusual fonts, scans and complex layouts may need a small correction.'],['Can I use it on my phone?','Yes. You can also take a photo of a page and make a PDF from it.']];
export const LIVE='https://pdf.inovatesolutiontechnology.in';
