// node için: kuralları ve savaş motorunu sırasıyla yükler. Tarayıcıda aynı sıra index.html'deki script etiketlerindedir.
require('../veri.js');for(const d of['tur','yaratik','gelisim','durum','arena','hasar','yakala','savas','odul','market','dogma','saha','kayit'])require('./'+d+'.js');for(const d of['motor','stiller','boss','yz'])require('../aksiyon/'+d+'.js');module.exports=globalThis.EM;
