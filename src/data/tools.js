export const categories = [
  { name: 'Organize', note: 'Bring every page into the right order.', icon: 'layers', tools: [
    ['Merge PDF','Combine multiple documents into one polished file.','merge-pdf','merge'],
    ['Split PDF','Separate selected pages into individual files.','split-pdf','split'],
    ['Rotate PDF','Set every page in the right direction.','rotate-pdf','rotate'],
    ['Organize PDF','Reorder, remove and arrange pages.','organize-pdf','organize']
  ]},
  { name: 'Convert', note: 'Move seamlessly between formats.', icon: 'refresh', tools: [
    ['PDF to Word','Turn PDF documents into editable Word files.','pdf-to-word','file-text'],
    ['PDF to PowerPoint','Convert pages into presentation slides.','pdf-to-powerpoint','presentation'],
    ['PDF to Excel','Extract tables into a spreadsheet.','pdf-to-excel','table'],
    ['Word to PDF','Create a share-ready PDF from Word.','word-to-pdf','file'],
    ['PowerPoint to PDF','Export presentations as PDF documents.','powerpoint-to-pdf','presentation'],
    ['Excel to PDF','Make spreadsheets easy to share.','excel-to-pdf','table'],
    ['PDF to JPG','Export PDF pages as images.','pdf-to-jpg','image'],
    ['JPG to PDF','Turn images into a single PDF.','jpg-to-pdf','image'],
    ['HTML to PDF','Save web pages as PDF documents.','html-to-pdf','code'],
    ['Scan to PDF','Create a PDF from scanned pages.','scan-to-pdf','scan']
  ]},
  { name: 'Edit', note: 'Make the finishing touches with confidence.', icon: 'edit', tools: [
    ['Edit PDF','Add text and annotations to a document.','edit-pdf','edit'],
    ['Watermark','Add a subtle mark to protect your work.','watermark','stamp'],
    ['Page numbers','Give every page a clear reference.','page-numbers','hash'],
    ['Crop PDF','Trim page edges and remove excess space.','crop-pdf','crop']
  ]},
  { name: 'Optimize', note: 'Lighter files. Better-ready documents.', icon: 'sparkles', tools: [
    ['Compress PDF','Reduce file size while preserving clarity.','compress-pdf','minimize'],
    ['PDF to PDF/A','Prepare documents for long-term archiving.','pdf-to-pdfa','archive'],
    ['Repair PDF','Try to recover a damaged PDF file.','repair-pdf','wrench'],
    ['OCR PDF','Make scanned text searchable.','ocr-pdf','scan']
  ]},
  { name: 'Security', note: 'Keep sensitive documents in your hands.', icon: 'shield', tools: [
    ['Sign PDF','Place your signature directly on a page.','sign-pdf','pen'],
    ['Unlock PDF','Remove a password from an eligible PDF.','unlock-pdf','unlock'],
    ['Protect PDF','Add password protection to a document.','protect-pdf','lock'],
    ['Redact PDF','Permanently cover confidential information.','redact-pdf','eye-off']
  ]},
  { name: 'Review', note: 'Understand what changed between versions.', icon: 'scan', tools: [
    ['Compare PDF','Review differences across two documents.','compare-pdf','git-compare']
  ]}
];

export const allTools = categories.flatMap(c => c.tools.map(t => ({
  title: t[0], description: t[1], slug: t[2], icon: t[3], category: c.name
})));

export const faqs = [
  ['Do I have to sign up?', 'No. Open a tool, add your file and download the result. Account requirements, if any, can be confirmed with the service owner.'],
  ['Is it free to use?', 'The reference service presents its PDF tools as free. Any usage limits are controlled by the service configuration.'],
  ['How long are files kept?', 'The reference service describes temporary file storage and scheduled clean-up. Please review the privacy information for the current retention policy.'],
  ['Will my converted document look exactly the same?', 'Conversions are designed to preserve layout as closely as possible. Complex fonts, scanned pages and intricate layouts may need a quick review.'],
  ['Can I use PDF Studio on my phone?', 'Yes. The interface is designed to adapt to mobile, tablet and desktop screens.']
];