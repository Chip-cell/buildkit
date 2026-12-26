// Apply only exact-model, corroborated prices; failed checks preserve historical observations.
const assert=require('node:assert/strict');
function applyPriceRechecks(data,audit,merged=()=>false){
  for(const row of audit.results){
    if(row.kind==='laptops'&&merged(row.id))continue;// now part of another record
    const record=data.prices[row.kind]?.[row.id],offer=record?.offers?.[row.index];
    assert(offer,'Missing offer '+row.kind+'/'+row.id+'/'+row.index);
    if(offer.priceAttemptedAt&&offer.priceAttemptedAt>audit.summary.checkedAt)continue;// never let an older check overwrite a newer one
    assert([row.sourceUrl||'',row.linkUrl].includes(offer.sourceUrl||''),'Price-check source no longer matches');
    assert.equal(String(offer.sku||'').trim().toUpperCase(),String(row.sku||'').trim().toUpperCase(),'Price-check model no longer matches');
    const verified=/^VERIFIED_PRICE_(IN_STOCK|OUT_OF_STOCK|STOCK_UNKNOWN)$/.test(row.status);
    offer.priceCheckStatus=row.status;offer.priceAttemptedAt=audit.summary.checkedAt;offer.priceCheckNote=row.note||row.status.replaceAll('_',' ');
    if(!verified)continue;
    assert(row.identityMatched&&Number.isFinite(row.observedPrice)&&row.observedPrice>0,'Unconfirmed price cannot be applied');
    const old={observedAt:offer.checkedAt,retailer:offer.retailer,sku:offer.sku,price:offer.price,stock:offer.stock||null,sourceUrl:offer.sourceUrl};
    if(row.linkUrl)offer.sourceUrl=row.linkUrl;// opens the exact variant
    const observation={observedAt:audit.summary.checkedAt,retailer:offer.retailer,sku:offer.sku,price:row.observedPrice,stock:row.inStock===true?'IN_STOCK':row.inStock===false?'OUT_OF_STOCK':'UNKNOWN',sourceUrl:offer.sourceUrl,method:row.priceMethod};
    record.history=record.history||[];
    for(const point of [old,observation])if(!record.history.some(x=>x.observedAt===point.observedAt&&x.retailer===point.retailer&&x.sku===point.sku&&x.price===point.price&&x.stock===point.stock&&x.sourceUrl===point.sourceUrl))record.history.push(point);
    Object.assign(offer,{price:row.observedPrice,inStock:row.inStock,stock:observation.stock,checkedAt:audit.summary.checkedAt,listingSourced:row.fromListing===true,...(row.fromListing?{linkStatus:'LISTING_READ',sourceQuality:'STORE_LISTING'}:{exactSkuMatch:true,configurationVerified:offer.configurationVerified===false?false:true,linkStatus:'VERIFIED',linkCheckedAt:audit.summary.checkedAt,httpStatus:200,sourceQuality:'PRODUCT_PAGE'}),operatorSupplied:false,checkedFields:[...new Set([...(offer.checkedFields||[]),'sku','price','stock'])],priceEvidenceMethod:row.priceMethod});
    record.verifiedAt=audit.summary.checkedAt;
  }
  if(!audit.summary.partial)data.priceRecheckAudit=audit.summary;// a check of a few items does not stand for the whole catalogue
}
module.exports=applyPriceRechecks;
if(require.main===module){
 const sourceUrl='https://example.com/exact-product';const data={prices:{components:{a:{offers:[{sourceUrl,sku:'ABC123',price:100,checkedAt:'2026-09-10',retailer:'Store',stock:'IN_STOCK'}],history:[]}},laptops:{}}};
 const audit={summary:{checkedAt:'2026-10-24'},results:[{kind:'components',id:'a',index:0,sourceUrl,sku:'ABC123',status:'VERIFIED_PRICE_OUT_OF_STOCK',identityMatched:true,observedPrice:120,inStock:false,priceMethod:'PRIMARY_PRICE'}]};
 applyPriceRechecks(data,audit);assert.equal(data.prices.components.a.offers[0].price,120);assert.equal(data.prices.components.a.offers[0].inStock,false);assert(data.prices.components.a.history.some(x=>x.price===100&&x.observedAt==='2026-09-10'));
 const before=JSON.stringify(data);applyPriceRechecks(data,audit);assert.equal(JSON.stringify(data),before,'Repeated updates must not add history');
 const failed=structuredClone(audit);failed.results[0].status='CONFIGURATION_MISMATCH';failed.results[0].observedPrice=999;applyPriceRechecks(data,failed);assert.equal(data.prices.components.a.offers[0].price,120);assert.equal(data.prices.components.a.offers[0].checkedAt,'2026-10-24');
 const newer=structuredClone(audit);newer.summary.checkedAt='2026-12-22';newer.results[0].observedPrice=150;applyPriceRechecks(data,newer);applyPriceRechecks(data,audit);assert.equal(data.prices.components.a.offers[0].price,150,'An older check must not overwrite a newer one');
 console.log('PASS: verified-only updates, out-of-stock references, preserved history, idempotence and newest-check-wins.');
}
