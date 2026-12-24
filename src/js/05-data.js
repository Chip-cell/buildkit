/* ---------- Data loading ----------
   The page starts with the parts file only. Laptops and scores follow once the first screen is up, or straight away
   when the visitor opens something that needs them. Notes, evidence and price history load when they are asked for.
   A standalone preview has the same files inside the page, so both builds run the same code. */
var BK_FILE_NAMES={parts:"the parts list",laptops:"the laptop list",scores:"the test scores",details:"the laptop notes",history:"the price history"};
var bkFiles={};
function bkFile(name){
  if(bkFiles[name])return bkFiles[name];
  var inside=window.__BK_EMBEDDED__,map=window.__BK_FILES__||{};
  if(inside)return bkFiles[name]=Promise.resolve(inside[name]);
  return bkFiles[name]=fetch(map[name]).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();}).catch(function(err){
    bkFiles[name]=null;var e=new Error("Could not load "+(BK_FILE_NAMES[name]||name)+": "+err.message);e.__bkFile=BK_FILE_NAMES[name]||name;throw e;});
}
/* Addresses that repeat are stored once. Put them back. */
function bkInflate(file){
  file.records.forEach(function(L){
    var offers=(file.prices[L.id]||{}).offers||[];
    offers.forEach(function(o){
      if(o.canonicalUrl===1)o.canonicalUrl=o.sourceUrl;
      for(var k in file.usual)if(!(k in o))o[k]=file.usual[k];else if(o[k]===null)delete o[k];
    });
    if(typeof L.specSource==="number")L.specSource=(offers[L.specSource]||{}).sourceUrl;
  });
  return file;
}
/* A saved snapshot has no live feed. Set window.__BK_PRICE_FEED_URL__ before this file runs to add one. */
window.__BK_BUILD_MODE__="single-file";
if(typeof window.__BK_PRICE_FEED_URL__==="undefined")window.__BK_PRICE_FEED_URL__=null;
